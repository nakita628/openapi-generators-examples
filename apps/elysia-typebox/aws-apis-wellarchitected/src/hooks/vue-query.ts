import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
>(params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>) {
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
      const { data, error } = await client
        .workloads(toValue(params))
        .associateLenses.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: Parameters<ReturnType<typeof client.lenses>['shares']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses/{LensAlias}/shares', toValue(params), keyArgs] as const
}

export function getLensesLensAliasSharesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: Parameters<ReturnType<typeof client.lenses>['shares']['get']>[0],
) {
  return {
    queryKey: computed(() => getLensesLensAliasSharesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lenses(toValue(params))
        .shares.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLensesLensAliasSharesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLensesLensAliasSharesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lenses(toValue(params))
          .shares.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>) {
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
      const { data, error } = await client.lenses(toValue(params)).shares.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>) {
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
      const { data, error } = await client.lenses(toValue(params)).versions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>) {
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
      const { data, error } = await client.workloads(toValue(params)).milestones.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.workloads.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.workloads.post>[0]
            options?: Parameters<typeof client.workloads.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: Parameters<ReturnType<typeof client.workloads>['shares']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workloads', '/workloads/{WorkloadId}/shares', toValue(params), keyArgs] as const
}

export function getWorkloadsWorkloadIdSharesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: Parameters<ReturnType<typeof client.workloads>['shares']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkloadsWorkloadIdSharesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workloads(toValue(params))
        .shares.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkloadsWorkloadIdSharesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getWorkloadsWorkloadIdSharesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workloads(toValue(params))
          .shares.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>) {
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
      const { data, error } = await client.workloads(toValue(params)).shares.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>) {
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
      const { data, error } = await client
        .workloads(toValue(params))
        .disassociateLenses.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: Parameters<ReturnType<typeof client.lenses>['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses/{LensAlias}/export', toValue(params), keyArgs] as const
}

export function getLensesLensAliasExportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: Parameters<ReturnType<typeof client.lenses>['export']['get']>[0],
) {
  return {
    queryKey: computed(() => getLensesLensAliasExportQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lenses(toValue(params))
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLensesLensAliasExportQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLensesLensAliasExportQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lenses(toValue(params))
          .export.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workloads',
    '/workloads/{WorkloadId}/lensReviews/{LensAlias}/answers/{QuestionId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workloads(toValue(params))
        .lensReviews(toValue(params2))
        .answers(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workloads(toValue(params))
          .lensReviews(toValue(params2))
          .answers(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>[0]
  >,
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
        .workloads(toValue(params))
        .lensReviews(toValue(params2))
        .answers(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getConsolidatedReportFormatQueryOptions(
  options: Parameters<(typeof client)['consolidatedReport#Format']['get']>[0],
) {
  return {
    queryKey: getConsolidatedReportFormatQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['consolidatedReport#Format'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsolidatedReportFormatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['consolidatedReport#Format']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConsolidatedReportFormatQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['consolidatedReport#Format'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLensesLensAliasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: Parameters<ReturnType<typeof client.lenses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses/{LensAlias}', toValue(params), keyArgs] as const
}

export function getLensesLensAliasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: Parameters<ReturnType<typeof client.lenses>['get']>[0],
) {
  return {
    queryKey: computed(() => getLensesLensAliasQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lenses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLensesLensAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLensesLensAliasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lenses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLensesLensAliasQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lenses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workloads',
    '/workloads/{WorkloadId}/lensReviews/{LensAlias}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getWorkloadsWorkloadIdLensReviewsLensAliasQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workloads(toValue(params))
        .lensReviews(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getWorkloadsWorkloadIdLensReviewsLensAliasQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workloads(toValue(params))
          .lensReviews(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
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
        .workloads(toValue(params))
        .lensReviews(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workloads',
    '/workloads/{WorkloadId}/lensReviews/{LensAlias}/report',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasReportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWorkloadsWorkloadIdLensReviewsLensAliasReportQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workloads(toValue(params))
        .lensReviews(toValue(params2))
        .report.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasReportQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getWorkloadsWorkloadIdLensReviewsLensAliasReportQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workloads(toValue(params))
          .lensReviews(toValue(params2))
          .report.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLensesLensAliasVersionDifferenceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: Parameters<ReturnType<typeof client.lenses>['versionDifference']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses/{LensAlias}/versionDifference', toValue(params), keyArgs] as const
}

export function getLensesLensAliasVersionDifferenceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: Parameters<ReturnType<typeof client.lenses>['versionDifference']['get']>[0],
) {
  return {
    queryKey: computed(() => getLensesLensAliasVersionDifferenceQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lenses(toValue(params))
        .versionDifference.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lenses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLensesLensAliasVersionDifferenceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLensesLensAliasVersionDifferenceQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lenses(toValue(params))
          .versionDifference.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['milestones']>[0]>,
) {
  return [
    'workloads',
    '/workloads/{WorkloadId}/milestones/{MilestoneNumber}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['milestones']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workloads(toValue(params))
        .milestones(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['milestones']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workloads(toValue(params))
          .milestones(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkloadsWorkloadIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
) {
  return ['workloads', '/workloads/{WorkloadId}', toValue(params)] as const
}

export function getWorkloadsWorkloadIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: Parameters<ReturnType<typeof client.workloads>['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkloadsWorkloadIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workloads(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkloadsWorkloadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkloadsWorkloadIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getWorkloadsWorkloadIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workloads(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>) {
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
      const { data, error } = await client.workloads(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.importLens.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.importLens.put>[0]
            options?: Parameters<typeof client.importLens.put>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workloads',
    '/workloads/{WorkloadId}/lensReviews/{LensAlias}/answers',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workloads(toValue(params))
        .lensReviews(toValue(params2))
        .answers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workloads(toValue(params))
          .lensReviews(toValue(params2))
          .answers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>) {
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
      const { data, error } = await client.workloads(toValue(params)).checks.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>) {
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
      const { data, error } = await client
        .workloads(toValue(params))
        .checkSummaries.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workloads',
    '/workloads/{WorkloadId}/lensReviews/{LensAlias}/improvements',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workloads(toValue(params))
        .lensReviews(toValue(params2))
        .improvements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.workloads>['lensReviews']
                >['improvements']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.workloads>['lensReviews']
                >['improvements']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workloads(toValue(params))
          .lensReviews(toValue(params2))
          .improvements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkloadsWorkloadIdLensReviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: Parameters<ReturnType<typeof client.workloads>['lensReviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workloads', '/workloads/{WorkloadId}/lensReviews', toValue(params), keyArgs] as const
}

export function getWorkloadsWorkloadIdLensReviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: Parameters<ReturnType<typeof client.workloads>['lensReviews']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkloadsWorkloadIdLensReviewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workloads(toValue(params))
        .lensReviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkloadsWorkloadIdLensReviewsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getWorkloadsWorkloadIdLensReviewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workloads(toValue(params))
          .lensReviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLensesQueryKey(options?: Parameters<typeof client.lenses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses', keyArgs] as const
}

export function getLensesQueryOptions(options?: Parameters<typeof client.lenses.get>[0]) {
  return {
    queryKey: getLensesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLenses<
  TData = Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
          ReturnType<typeof getLensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLensesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lenses.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>) {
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
      const { data, error } = await client
        .workloads(toValue(params))
        .milestonesSummaries.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.notifications.post>[0]
            options?: Parameters<typeof client.notifications.post>[1]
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

export function getShareInvitationsQueryOptions(
  options?: Parameters<typeof client.shareInvitations.get>[0],
) {
  return {
    queryKey: getShareInvitationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shareInvitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShareInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shareInvitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
          ReturnType<typeof getShareInvitationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shareInvitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShareInvitationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shareInvitations.get({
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

export function getTagsWorkloadArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{WorkloadArn}', toValue(params)] as const
}

export function getTagsWorkloadArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsWorkloadArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsWorkloadArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsWorkloadArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsWorkloadArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsWorkloadArnMutationKey() {
  return ['tags', '/tags/{WorkloadArn}', 'POST'] as const
}

export function getPostTagsWorkloadArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsWorkloadArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shareInvitations>[0]>) {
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
      const { data, error } = await client.shareInvitations(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shareInvitations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['shares']>[0]>,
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
      const { data, error } = await client
        .workloads(toValue(params))
        .shares(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['shares']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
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
        .workloads(toValue(params))
        .lensReviews(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.workloads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
