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

export function getConsolidatedReportFormatKey() {
  return ['consolidatedReport#Format'] as const
}

export function getGlobalSettingsKey() {
  return ['global-settings'] as const
}

export function getImportLensKey() {
  return ['importLens'] as const
}

export function getLensesKey() {
  return ['lenses'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getShareInvitationsKey() {
  return ['shareInvitations'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getWorkloadsKey() {
  return ['workloads'] as const
}

export function getWorkloadsSummariesKey() {
  return ['workloadsSummaries'] as const
}

export function getPatchWorkloadsWorkloadIdAssociateLensesMutationKey() {
  return ['workloads', '/workloads/{WorkloadId}/associateLenses', 'PATCH'] as const
}

export function getPatchWorkloadsWorkloadIdAssociateLensesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['associateLenses']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workloads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workloads>['associateLenses']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workloads>['associateLenses']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.workloads>['associateLenses']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWorkloadsWorkloadIdAssociateLensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workloads(params).associateLenses.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWorkloadsWorkloadIdAssociateLenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['associateLenses']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['associateLenses']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workloads>['associateLenses']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.workloads>['associateLenses']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWorkloadsWorkloadIdAssociateLensesMutationOptions<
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

export function getLensesLensAliasSharesQueryKey(
  params: Parameters<typeof client.lenses>[0],
  options?: Parameters<ReturnType<typeof client.lenses>['shares']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses/{LensAlias}/shares', params, keyArgs] as const
}

export function getLensesLensAliasSharesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: Parameters<ReturnType<typeof client.lenses>['shares']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLensesLensAliasSharesQueryKey>
  >({
    queryKey: getLensesLensAliasSharesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lenses(params)
        .shares.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLensesLensAliasShares<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLensesLensAliasSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lenses>['shares']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLensesLensAliasSharesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLensesLensAliasShares<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLensesLensAliasSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lenses>['shares']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLensesLensAliasSharesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLensesLensAliasSharesMutationKey() {
  return ['lenses', '/lenses/{LensAlias}/shares', 'POST'] as const
}

export function getPostLensesLensAliasSharesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lenses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lenses>['shares']['post']>[0]
      options?: Parameters<ReturnType<typeof client.lenses>['shares']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLensesLensAliasSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lenses(params).shares.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLensesLensAliasShares<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.lenses>['shares']['post']>[0]
          options?: Parameters<ReturnType<typeof client.lenses>['shares']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLensesLensAliasSharesMutationOptions<TError, TOnMutateResult>(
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

export function getPostLensesLensAliasVersionsMutationKey() {
  return ['lenses', '/lenses/{LensAlias}/versions', 'POST'] as const
}

export function getPostLensesLensAliasVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lenses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lenses>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lenses>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.lenses>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLensesLensAliasVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lenses(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLensesLensAliasVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lenses>['versions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.lenses>['versions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.lenses>['versions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLensesLensAliasVersionsMutationOptions<TError, TOnMutateResult>(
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

export function getPostWorkloadsWorkloadIdMilestonesMutationKey() {
  return ['workloads', '/workloads/{WorkloadId}/milestones', 'POST'] as const
}

export function getPostWorkloadsWorkloadIdMilestonesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['milestones']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workloads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workloads>['milestones']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workloads>['milestones']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workloads>['milestones']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkloadsWorkloadIdMilestonesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workloads(params).milestones.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkloadsWorkloadIdMilestones<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['milestones']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['milestones']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workloads>['milestones']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workloads>['milestones']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkloadsWorkloadIdMilestonesMutationOptions<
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

export function getPostWorkloadsMutationKey() {
  return ['workloads', '/workloads', 'POST'] as const
}

export function getPostWorkloadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workloads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workloads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workloads.post>[0]
      options?: Parameters<typeof client.workloads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workloads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkloads<
  TError = Exclude<Awaited<ReturnType<typeof client.workloads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.workloads.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.workloads.post>[0]
          options?: Parameters<typeof client.workloads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkloadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkloadsWorkloadIdSharesQueryKey(
  params: Parameters<typeof client.workloads>[0],
  options?: Parameters<ReturnType<typeof client.workloads>['shares']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workloads', '/workloads/{WorkloadId}/shares', params, keyArgs] as const
}

export function getWorkloadsWorkloadIdSharesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: Parameters<ReturnType<typeof client.workloads>['shares']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkloadsWorkloadIdSharesQueryKey>
  >({
    queryKey: getWorkloadsWorkloadIdSharesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workloads(params)
        .shares.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkloadsWorkloadIdShares<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workloads>['shares']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkloadsWorkloadIdSharesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkloadsWorkloadIdShares<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workloads>['shares']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkloadsWorkloadIdSharesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWorkloadsWorkloadIdSharesMutationKey() {
  return ['workloads', '/workloads/{WorkloadId}/shares', 'POST'] as const
}

export function getPostWorkloadsWorkloadIdSharesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workloads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workloads>['shares']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workloads>['shares']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkloadsWorkloadIdSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workloads(params).shares.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkloadsWorkloadIdShares<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workloads>['shares']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workloads>['shares']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkloadsWorkloadIdSharesMutationOptions<TError, TOnMutateResult>(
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

export function getPatchWorkloadsWorkloadIdDisassociateLensesMutationKey() {
  return ['workloads', '/workloads/{WorkloadId}/disassociateLenses', 'PATCH'] as const
}

export function getPatchWorkloadsWorkloadIdDisassociateLensesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workloads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWorkloadsWorkloadIdDisassociateLensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workloads(params).disassociateLenses.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWorkloadsWorkloadIdDisassociateLenses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.workloads>['disassociateLenses']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWorkloadsWorkloadIdDisassociateLensesMutationOptions<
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

export function getLensesLensAliasExportQueryKey(
  params: Parameters<typeof client.lenses>[0],
  options?: Parameters<ReturnType<typeof client.lenses>['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses/{LensAlias}/export', params, keyArgs] as const
}

export function getLensesLensAliasExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: Parameters<ReturnType<typeof client.lenses>['export']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLensesLensAliasExportQueryKey>
  >({
    queryKey: getLensesLensAliasExportQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lenses(params)
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLensesLensAliasExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLensesLensAliasExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lenses>['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLensesLensAliasExportQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLensesLensAliasExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLensesLensAliasExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lenses>['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLensesLensAliasExportQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryKey(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workloads',
    '/workloads/{WorkloadId}/lensReviews/{LensAlias}/answers/{QuestionId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryKey>
  >({
    queryKey: getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workloads(params)
        .lensReviews(params2)
        .answers(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdMutationKey() {
  return [
    'workloads',
    '/workloads/{WorkloadId}/lensReviews/{LensAlias}/answers/{QuestionId}',
    'PATCH',
  ] as const
}

export function getPatchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workloads(params)
        .lensReviews(params2)
        .answers(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
            >['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConsolidatedReportFormatQueryKey(
  options: Parameters<(typeof client)['consolidatedReport#Format']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consolidatedReport#Format', '/consolidatedReport#Format', keyArgs] as const
}

export function getConsolidatedReportFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['consolidatedReport#Format']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsolidatedReportFormatQueryKey>
  >({
    queryKey: getConsolidatedReportFormatQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['consolidatedReport#Format'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsolidatedReportFormat<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsolidatedReportFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['consolidatedReport#Format']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getConsolidatedReportFormatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConsolidatedReportFormat<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsolidatedReportFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['consolidatedReport#Format']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getConsolidatedReportFormatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLensesLensAliasQueryKey(
  params: Parameters<typeof client.lenses>[0],
  options?: Parameters<ReturnType<typeof client.lenses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses/{LensAlias}', params, keyArgs] as const
}

export function getLensesLensAliasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: Parameters<ReturnType<typeof client.lenses>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLensesLensAliasQueryKey>
  >({
    queryKey: getLensesLensAliasQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lenses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLensesLensAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLensesLensAliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lenses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLensesLensAliasQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLensesLensAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLensesLensAliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lenses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLensesLensAliasQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasQueryKey(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workloads',
    '/workloads/{WorkloadId}/lensReviews/{LensAlias}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasQueryKey>
  >({
    queryKey: getWorkloadsWorkloadIdLensReviewsLensAliasQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workloads(params)
        .lensReviews(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkloadsWorkloadIdLensReviewsLensAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkloadsWorkloadIdLensReviewsLensAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchWorkloadsWorkloadIdLensReviewsLensAliasMutationKey() {
  return ['workloads', '/workloads/{WorkloadId}/lensReviews/{LensAlias}', 'PATCH'] as const
}

export function getPatchWorkloadsWorkloadIdLensReviewsLensAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWorkloadsWorkloadIdLensReviewsLensAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workloads(params)
        .lensReviews(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWorkloadsWorkloadIdLensReviewsLensAlias<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWorkloadsWorkloadIdLensReviewsLensAliasMutationOptions<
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

export function getWorkloadsWorkloadIdLensReviewsLensAliasReportQueryKey(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workloads',
    '/workloads/{WorkloadId}/lensReviews/{LensAlias}/report',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasReportQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasReportQueryKey>
  >({
    queryKey: getWorkloadsWorkloadIdLensReviewsLensAliasReportQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workloads(params)
        .lensReviews(params2)
        .report.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkloadsWorkloadIdLensReviewsLensAliasReport<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasReportQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkloadsWorkloadIdLensReviewsLensAliasReport<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasReportQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLensesLensAliasVersionDifferenceQueryKey(
  params: Parameters<typeof client.lenses>[0],
  options?: Parameters<ReturnType<typeof client.lenses>['versionDifference']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses/{LensAlias}/versionDifference', params, keyArgs] as const
}

export function getLensesLensAliasVersionDifferenceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: Parameters<ReturnType<typeof client.lenses>['versionDifference']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLensesLensAliasVersionDifferenceQueryKey>
  >({
    queryKey: getLensesLensAliasVersionDifferenceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lenses(params)
        .versionDifference.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLensesLensAliasVersionDifference<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLensesLensAliasVersionDifferenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lenses>['versionDifference']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLensesLensAliasVersionDifferenceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLensesLensAliasVersionDifference<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLensesLensAliasVersionDifferenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lenses>['versionDifference']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLensesLensAliasVersionDifferenceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryKey(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['milestones']>[0],
) {
  return [
    'workloads',
    '/workloads/{WorkloadId}/milestones/{MilestoneNumber}',
    params,
    params2,
  ] as const
}

export function getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['milestones']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryKey>
  >({
    queryKey: getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workloads(params)
        .milestones(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkloadsWorkloadIdMilestonesMilestoneNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['milestones']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkloadsWorkloadIdMilestonesMilestoneNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['milestones']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkloadsWorkloadIdQueryKey(params: Parameters<typeof client.workloads>[0]) {
  return ['workloads', '/workloads/{WorkloadId}', params] as const
}

export function getWorkloadsWorkloadIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: Parameters<ReturnType<typeof client.workloads>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkloadsWorkloadIdQueryKey>
  >({
    queryKey: getWorkloadsWorkloadIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workloads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkloadsWorkloadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workloads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkloadsWorkloadIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkloadsWorkloadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workloads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkloadsWorkloadIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchWorkloadsWorkloadIdMutationKey() {
  return ['workloads', '/workloads/{WorkloadId}', 'PATCH'] as const
}

export function getPatchWorkloadsWorkloadIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workloads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workloads>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workloads>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.workloads>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWorkloadsWorkloadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workloads(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWorkloadsWorkloadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workloads>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.workloads>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWorkloadsWorkloadIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutImportLensMutationKey() {
  return ['importLens', '/importLens', 'PUT'] as const
}

export function getPutImportLensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.importLens.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.importLens.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.importLens.put>[0]
      options?: Parameters<typeof client.importLens.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutImportLensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.importLens.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutImportLens<
  TError = Exclude<Awaited<ReturnType<typeof client.importLens.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.importLens.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.importLens.put>[0]
          options?: Parameters<typeof client.importLens.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutImportLensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQueryKey(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workloads',
    '/workloads/{WorkloadId}/lensReviews/{LensAlias}/answers',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQueryKey>
  >({
    queryKey: getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workloads(params)
        .lensReviews(params2)
        .answers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkloadsWorkloadIdLensReviewsLensAliasAnswers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkloadsWorkloadIdLensReviewsLensAliasAnswers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWorkloadsWorkloadIdChecksMutationKey() {
  return ['workloads', '/workloads/{WorkloadId}/checks', 'POST'] as const
}

export function getPostWorkloadsWorkloadIdChecksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['checks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workloads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workloads>['checks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workloads>['checks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workloads>['checks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkloadsWorkloadIdChecksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workloads(params).checks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkloadsWorkloadIdChecks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['checks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['checks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workloads>['checks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workloads>['checks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkloadsWorkloadIdChecksMutationOptions<TError, TOnMutateResult>(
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

export function getPostWorkloadsWorkloadIdCheckSummariesMutationKey() {
  return ['workloads', '/workloads/{WorkloadId}/checkSummaries', 'POST'] as const
}

export function getPostWorkloadsWorkloadIdCheckSummariesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['checkSummaries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workloads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workloads>['checkSummaries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workloads>['checkSummaries']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workloads>['checkSummaries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkloadsWorkloadIdCheckSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workloads(params).checkSummaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkloadsWorkloadIdCheckSummaries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['checkSummaries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['checkSummaries']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workloads>['checkSummaries']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workloads>['checkSummaries']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkloadsWorkloadIdCheckSummariesMutationOptions<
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

export function getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryKey(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workloads',
    '/workloads/{WorkloadId}/lensReviews/{LensAlias}/improvements',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryKey>
  >({
    queryKey: getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workloads(params)
        .lensReviews(params2)
        .improvements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkloadsWorkloadIdLensReviewsLensAliasImprovements<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkloadsWorkloadIdLensReviewsLensAliasImprovements<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkloadsWorkloadIdLensReviewsQueryKey(
  params: Parameters<typeof client.workloads>[0],
  options?: Parameters<ReturnType<typeof client.workloads>['lensReviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workloads', '/workloads/{WorkloadId}/lensReviews', params, keyArgs] as const
}

export function getWorkloadsWorkloadIdLensReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: Parameters<ReturnType<typeof client.workloads>['lensReviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkloadsWorkloadIdLensReviewsQueryKey>
  >({
    queryKey: getWorkloadsWorkloadIdLensReviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workloads(params)
        .lensReviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkloadsWorkloadIdLensReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdLensReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workloads>['lensReviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkloadsWorkloadIdLensReviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkloadsWorkloadIdLensReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkloadsWorkloadIdLensReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workloads>['lensReviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkloadsWorkloadIdLensReviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLensesQueryKey(options?: Parameters<typeof client.lenses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses', keyArgs] as const
}

export function getLensesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lenses.get>>['error'], null>,
>(options?: Parameters<typeof client.lenses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLensesQueryKey>
  >({
    queryKey: getLensesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLenses<
  TData = Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLenses<
  TData = Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWorkloadsWorkloadIdMilestonesSummariesMutationKey() {
  return ['workloads', '/workloads/{WorkloadId}/milestonesSummaries', 'POST'] as const
}

export function getPostWorkloadsWorkloadIdMilestonesSummariesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workloads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkloadsWorkloadIdMilestonesSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workloads(params).milestonesSummaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkloadsWorkloadIdMilestonesSummaries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.workloads>['milestonesSummaries']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkloadsWorkloadIdMilestonesSummariesMutationOptions<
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

export function getPostNotificationsMutationKey() {
  return ['notifications', '/notifications', 'POST'] as const
}

export function getPostNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.post>[0]
      options?: Parameters<typeof client.notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.notifications.post>[0]
          options?: Parameters<typeof client.notifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShareInvitationsQueryKey(
  options?: Parameters<typeof client.shareInvitations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shareInvitations', '/shareInvitations', keyArgs] as const
}

export function getShareInvitationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shareInvitations.get>>['error'], null>,
>(options?: Parameters<typeof client.shareInvitations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShareInvitationsQueryKey>
  >({
    queryKey: getShareInvitationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shareInvitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShareInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shareInvitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShareInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shareInvitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShareInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShareInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shareInvitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShareInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shareInvitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShareInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsWorkloadArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{WorkloadArn}', params] as const
}

export function getTagsWorkloadArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsWorkloadArnQueryKey>
  >({
    queryKey: getTagsWorkloadArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsWorkloadArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsWorkloadArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsWorkloadArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsWorkloadArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsWorkloadArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsWorkloadArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsWorkloadArnMutationKey() {
  return ['tags', '/tags/{WorkloadArn}', 'POST'] as const
}

export function getPostTagsWorkloadArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsWorkloadArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsWorkloadArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsWorkloadArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWorkloadsSummariesMutationKey() {
  return ['workloadsSummaries', '/workloadsSummaries', 'POST'] as const
}

export function getPostWorkloadsSummariesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workloadsSummaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workloadsSummaries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workloadsSummaries.post>[0]
      options?: Parameters<typeof client.workloadsSummaries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkloadsSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workloadsSummaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkloadsSummaries<
  TError = Exclude<Awaited<ReturnType<typeof client.workloadsSummaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.workloadsSummaries.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.workloadsSummaries.post>[0]
          options?: Parameters<typeof client.workloadsSummaries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkloadsSummariesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchGlobalSettingsMutationKey() {
  return ['global-settings', '/global-settings', 'PATCH'] as const
}

export function getPatchGlobalSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['global-settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['global-settings']['patch']>[0]
      options?: Parameters<(typeof client)['global-settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGlobalSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-settings'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGlobalSettings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['global-settings']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['global-settings']['patch']>[0]
          options?: Parameters<(typeof client)['global-settings']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchGlobalSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchShareInvitationsShareInvitationIdMutationKey() {
  return ['shareInvitations', '/shareInvitations/{ShareInvitationId}', 'PATCH'] as const
}

export function getPatchShareInvitationsShareInvitationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shareInvitations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shareInvitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shareInvitations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shareInvitations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.shareInvitations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchShareInvitationsShareInvitationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shareInvitations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchShareInvitationsShareInvitationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shareInvitations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shareInvitations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shareInvitations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.shareInvitations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.shareInvitations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchShareInvitationsShareInvitationIdMutationOptions<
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

export function getPatchWorkloadsWorkloadIdSharesShareIdMutationKey() {
  return ['workloads', '/workloads/{WorkloadId}/shares/{ShareId}', 'PATCH'] as const
}

export function getPatchWorkloadsWorkloadIdSharesShareIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['shares']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWorkloadsWorkloadIdSharesShareIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workloads(params).shares(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWorkloadsWorkloadIdSharesShareId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['shares']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWorkloadsWorkloadIdSharesShareIdMutationOptions<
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

export function getPutWorkloadsWorkloadIdLensReviewsLensAliasUpgradeMutationKey() {
  return ['workloads', '/workloads/{WorkloadId}/lensReviews/{LensAlias}/upgrade', 'PUT'] as const
}

export function getPutWorkloadsWorkloadIdLensReviewsLensAliasUpgradeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkloadsWorkloadIdLensReviewsLensAliasUpgradeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workloads(params)
        .lensReviews(params2)
        .upgrade.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWorkloadsWorkloadIdLensReviewsLensAliasUpgrade<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWorkloadsWorkloadIdLensReviewsLensAliasUpgradeMutationOptions<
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
