import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPatchWorkloadsWorkloadIdAssociateLenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['associateLenses']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workloads>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWorkloadsWorkloadIdAssociateLensesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLensesLensAliasShares<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lenses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLensesLensAliasSharesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lenses>['shares']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLensesLensAliasSharesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostLensesLensAliasShares<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.lenses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLensesLensAliasSharesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostLensesLensAliasVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.lenses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLensesLensAliasVersionsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostWorkloadsWorkloadIdMilestones<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['milestones']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workloads>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWorkloadsWorkloadIdMilestonesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostWorkloads<
  TError = Exclude<Awaited<ReturnType<typeof client.workloads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.workloads.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.workloads.post>[0]
            options?: Parameters<typeof client.workloads.post>[1]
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
    const mutationDefaults = getPostWorkloadsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createWorkloadsWorkloadIdShares<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workloads>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkloadsWorkloadIdSharesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workloads>['shares']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkloadsWorkloadIdSharesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostWorkloadsWorkloadIdShares<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workloads>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWorkloadsWorkloadIdSharesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchWorkloadsWorkloadIdDisassociateLenses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workloads>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWorkloadsWorkloadIdDisassociateLensesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLensesLensAliasExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lenses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLensesLensAliasExportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lenses>['export']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLensesLensAliasExportQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId<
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
  params: () => Parameters<typeof client.workloads>[0],
  params2: () => Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPatchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId<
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
  params: () => Parameters<typeof client.workloads>[0],
  params2: () => Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPatchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createConsolidatedReportFormat<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConsolidatedReportFormatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['consolidatedReport#Format']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConsolidatedReportFormatQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createLensesLensAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.lenses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLensesLensAliasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lenses>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLensesLensAliasQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createWorkloadsWorkloadIdLensReviewsLensAlias<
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
  params: () => Parameters<typeof client.workloads>[0],
  params2: () => Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPatchWorkloadsWorkloadIdLensReviewsLensAlias<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workloads>[0],
  params2: () => Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWorkloadsWorkloadIdLensReviewsLensAliasMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createWorkloadsWorkloadIdLensReviewsLensAliasReport<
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
  params: () => Parameters<typeof client.workloads>[0],
  params2: () => Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasReportQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createLensesLensAliasVersionDifference<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lenses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLensesLensAliasVersionDifferenceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lenses>['versionDifference']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLensesLensAliasVersionDifferenceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createWorkloadsWorkloadIdMilestonesMilestoneNumber<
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
  params: () => Parameters<typeof client.workloads>[0],
  params2: () => Parameters<ReturnType<typeof client.workloads>['milestones']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkloadsWorkloadIdMilestonesMilestoneNumberQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createWorkloadsWorkloadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.workloads>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkloadsWorkloadIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workloads>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkloadsWorkloadIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPatchWorkloadsWorkloadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workloads>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWorkloadsWorkloadIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutImportLens<
  TError = Exclude<Awaited<ReturnType<typeof client.importLens.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.importLens.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.importLens.put>[0]
            options?: Parameters<typeof client.importLens.put>[1]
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
    const mutationDefaults = getPutImportLensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createWorkloadsWorkloadIdLensReviewsLensAliasAnswers<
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
  params: () => Parameters<typeof client.workloads>[0],
  params2: () => Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostWorkloadsWorkloadIdChecks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['checks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workloads>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWorkloadsWorkloadIdChecksMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostWorkloadsWorkloadIdCheckSummaries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['checkSummaries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workloads>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWorkloadsWorkloadIdCheckSummariesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createWorkloadsWorkloadIdLensReviewsLensAliasImprovements<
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
  params: () => Parameters<typeof client.workloads>[0],
  params2: () => Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createWorkloadsWorkloadIdLensReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workloads>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkloadsWorkloadIdLensReviewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workloads>['lensReviews']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkloadsWorkloadIdLensReviewsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createLenses<
  TData = Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lenses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLensesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lenses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLensesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostWorkloadsWorkloadIdMilestonesSummaries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workloads>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWorkloadsWorkloadIdMilestonesSummariesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.notifications.post>[0]
            options?: Parameters<typeof client.notifications.post>[1]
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
    const mutationDefaults = getPostNotificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createShareInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shareInvitations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getShareInvitationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shareInvitations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShareInvitationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTagsWorkloadArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsWorkloadArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsWorkloadArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostTagsWorkloadArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsWorkloadArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostWorkloadsSummaries<
  TError = Exclude<Awaited<ReturnType<typeof client.workloadsSummaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWorkloadsSummariesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchGlobalSettings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGlobalSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchShareInvitationsShareInvitationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shareInvitations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shareInvitations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchShareInvitationsShareInvitationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchWorkloadsWorkloadIdSharesShareId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workloads>[0],
  params2: () => Parameters<ReturnType<typeof client.workloads>['shares']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWorkloadsWorkloadIdSharesShareIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutWorkloadsWorkloadIdLensReviewsLensAliasUpgrade<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workloads>[0],
  params2: () => Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutWorkloadsWorkloadIdLensReviewsLensAliasUpgradeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
