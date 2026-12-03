import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPatchWorkloadsWorkloadIdAssociateLensesKey() {
  return ['workloads', '/workloads/{WorkloadId}/associateLenses', 'PATCH'] as const
}

export function usePatchWorkloadsWorkloadIdAssociateLenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['associateLenses']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['associateLenses']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['associateLenses']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['associateLenses']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWorkloadsWorkloadIdAssociateLensesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['associateLenses']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['associateLenses']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['associateLenses']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workloads>['associateLenses']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.workloads>['associateLenses']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workloads(params)
          .associateLenses.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLensesLensAliasSharesKey(
  params: Parameters<typeof client.lenses>[0],
  options?: Parameters<ReturnType<typeof client.lenses>['shares']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses/{LensAlias}/shares', params, keyArgs] as const
}

export function useGetLensesLensAliasShares<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lenses>['shares']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLensesLensAliasSharesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lenses(params).shares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLensesLensAliasShares<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lenses>['shares']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLensesLensAliasSharesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lenses(params).shares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLensesLensAliasSharesKey() {
  return ['lenses', '/lenses/{LensAlias}/shares', 'POST'] as const
}

export function usePostLensesLensAliasShares<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lenses>['shares']['post']>[0]
        options?: Parameters<ReturnType<typeof client.lenses>['shares']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLensesLensAliasSharesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['shares']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lenses>['shares']['post']>[0]
        options?: Parameters<ReturnType<typeof client.lenses>['shares']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.lenses>['shares']['post']>[0]
            options?: Parameters<ReturnType<typeof client.lenses>['shares']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lenses(params).shares.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLensesLensAliasVersionsKey() {
  return ['lenses', '/lenses/{LensAlias}/versions', 'POST'] as const
}

export function usePostLensesLensAliasVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lenses>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.lenses>['versions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLensesLensAliasVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lenses>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.lenses>['versions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.lenses>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.lenses>['versions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lenses(params).versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkloadsWorkloadIdMilestonesKey() {
  return ['workloads', '/workloads/{WorkloadId}/milestones', 'POST'] as const
}

export function usePostWorkloadsWorkloadIdMilestones<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['milestones']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['milestones']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['milestones']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['milestones']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkloadsWorkloadIdMilestonesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['milestones']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['milestones']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['milestones']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workloads>['milestones']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workloads>['milestones']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workloads(params)
          .milestones.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkloadsKey() {
  return ['workloads', '/workloads', 'POST'] as const
}

export function usePostWorkloads<
  TError = Exclude<Awaited<ReturnType<typeof client.workloads.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.workloads.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.workloads.post>[0]
      options?: Parameters<typeof client.workloads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkloadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.workloads.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.workloads.post>[0]
        options?: Parameters<typeof client.workloads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.workloads.post>[0]
            options?: Parameters<typeof client.workloads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.workloads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkloadsWorkloadIdSharesKey(
  params: Parameters<typeof client.workloads>[0],
  options?: Parameters<ReturnType<typeof client.workloads>['shares']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workloads', '/workloads/{WorkloadId}/shares', params, keyArgs] as const
}

export function useGetWorkloadsWorkloadIdShares<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workloads>['shares']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdSharesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workloads(params).shares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkloadsWorkloadIdShares<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workloads>['shares']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdSharesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workloads(params).shares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWorkloadsWorkloadIdSharesKey() {
  return ['workloads', '/workloads/{WorkloadId}/shares', 'POST'] as const
}

export function usePostWorkloadsWorkloadIdShares<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['shares']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['shares']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkloadsWorkloadIdSharesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['shares']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['shares']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['shares']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workloads>['shares']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workloads>['shares']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workloads(params).shares.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWorkloadsWorkloadIdDisassociateLensesKey() {
  return ['workloads', '/workloads/{WorkloadId}/disassociateLenses', 'PATCH'] as const
}

export function usePatchWorkloadsWorkloadIdDisassociateLenses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWorkloadsWorkloadIdDisassociateLensesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workloads>['disassociateLenses']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.workloads>['disassociateLenses']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workloads(params)
          .disassociateLenses.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLensesLensAliasExportKey(
  params: Parameters<typeof client.lenses>[0],
  options?: Parameters<ReturnType<typeof client.lenses>['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses/{LensAlias}/export', params, keyArgs] as const
}

export function useGetLensesLensAliasExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lenses>['export']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLensesLensAliasExportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lenses(params).export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLensesLensAliasExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lenses>['export']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLensesLensAliasExportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['export']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lenses(params).export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdKey(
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

export function useGetWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdKey(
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
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workloads(params)
          .lensReviews(params2)
          .answers(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdKey(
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
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workloads(params)
          .lensReviews(params2)
          .answers(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdKey() {
  return [
    'workloads',
    '/workloads/{WorkloadId}/lensReviews/{LensAlias}/answers/{QuestionId}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workloads(params)
          .lensReviews(params2)
          .answers(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConsolidatedReportFormatKey(
  options: Parameters<(typeof client)['consolidatedReport#Format']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consolidatedReport#Format', '/consolidatedReport#Format', keyArgs] as const
}

export function useGetConsolidatedReportFormat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['consolidatedReport#Format']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsolidatedReportFormatKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['consolidatedReport#Format'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsolidatedReportFormat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['consolidatedReport#Format']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsolidatedReportFormatKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['consolidatedReport#Format']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['consolidatedReport#Format'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLensesLensAliasKey(
  params: Parameters<typeof client.lenses>[0],
  options?: Parameters<ReturnType<typeof client.lenses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses/{LensAlias}', params, keyArgs] as const
}

export function useGetLensesLensAlias<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lenses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLensesLensAliasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lenses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLensesLensAlias<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lenses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLensesLensAliasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lenses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkloadsWorkloadIdLensReviewsLensAliasKey(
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

export function useGetWorkloadsWorkloadIdLensReviewsLensAlias<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdLensReviewsLensAliasKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workloads(params)
          .lensReviews(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkloadsWorkloadIdLensReviewsLensAlias<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdLensReviewsLensAliasKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workloads(params)
          .lensReviews(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchWorkloadsWorkloadIdLensReviewsLensAliasKey() {
  return ['workloads', '/workloads/{WorkloadId}/lensReviews/{LensAlias}', 'PATCH'] as const
}

export function usePatchWorkloadsWorkloadIdLensReviewsLensAlias<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWorkloadsWorkloadIdLensReviewsLensAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']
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
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workloads(params)
          .lensReviews(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkloadsWorkloadIdLensReviewsLensAliasReportKey(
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

export function useGetWorkloadsWorkloadIdLensReviewsLensAliasReport<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdLensReviewsLensAliasReportKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workloads(params)
          .lensReviews(params2)
          .report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkloadsWorkloadIdLensReviewsLensAliasReport<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdLensReviewsLensAliasReportKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['report']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workloads(params)
          .lensReviews(params2)
          .report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLensesLensAliasVersionDifferenceKey(
  params: Parameters<typeof client.lenses>[0],
  options?: Parameters<ReturnType<typeof client.lenses>['versionDifference']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses/{LensAlias}/versionDifference', params, keyArgs] as const
}

export function useGetLensesLensAliasVersionDifference<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lenses>['versionDifference']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLensesLensAliasVersionDifferenceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lenses(params).versionDifference.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLensesLensAliasVersionDifference<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lenses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lenses>['versionDifference']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLensesLensAliasVersionDifferenceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lenses>['versionDifference']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lenses(params).versionDifference.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkloadsWorkloadIdMilestonesMilestoneNumberKey(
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

export function useGetWorkloadsWorkloadIdMilestonesMilestoneNumber<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdMilestonesMilestoneNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workloads(params)
          .milestones(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkloadsWorkloadIdMilestonesMilestoneNumber<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdMilestonesMilestoneNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['milestones']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workloads(params)
          .milestones(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkloadsWorkloadIdKey(params: Parameters<typeof client.workloads>[0]) {
  return ['workloads', '/workloads/{WorkloadId}', params] as const
}

export function useGetWorkloadsWorkloadId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workloads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workloads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkloadsWorkloadId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workloads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workloads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchWorkloadsWorkloadIdKey() {
  return ['workloads', '/workloads/{WorkloadId}', 'PATCH'] as const
}

export function usePatchWorkloadsWorkloadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWorkloadsWorkloadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workloads>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.workloads>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workloads(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutImportLensKey() {
  return ['importLens', '/importLens', 'PUT'] as const
}

export function usePutImportLens<
  TError = Exclude<Awaited<ReturnType<typeof client.importLens.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.importLens.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.importLens.put>[0]
      options?: Parameters<typeof client.importLens.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutImportLensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.importLens.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.importLens.put>[0]
        options?: Parameters<typeof client.importLens.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.importLens.put>[0]
            options?: Parameters<typeof client.importLens.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.importLens.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkloadsWorkloadIdLensReviewsLensAliasAnswersKey(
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

export function useGetWorkloadsWorkloadIdLensReviewsLensAliasAnswers<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdLensReviewsLensAliasAnswersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workloads(params)
          .lensReviews(params2)
          .answers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkloadsWorkloadIdLensReviewsLensAliasAnswers<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdLensReviewsLensAliasAnswersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['answers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workloads(params)
          .lensReviews(params2)
          .answers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWorkloadsWorkloadIdChecksKey() {
  return ['workloads', '/workloads/{WorkloadId}/checks', 'POST'] as const
}

export function usePostWorkloadsWorkloadIdChecks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['checks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['checks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['checks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['checks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkloadsWorkloadIdChecksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['checks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['checks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['checks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workloads>['checks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workloads>['checks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workloads(params).checks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkloadsWorkloadIdCheckSummariesKey() {
  return ['workloads', '/workloads/{WorkloadId}/checkSummaries', 'POST'] as const
}

export function usePostWorkloadsWorkloadIdCheckSummaries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['checkSummaries']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['checkSummaries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['checkSummaries']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['checkSummaries']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkloadsWorkloadIdCheckSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['checkSummaries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['checkSummaries']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['checkSummaries']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workloads>['checkSummaries']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workloads>['checkSummaries']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workloads(params)
          .checkSummaries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkloadsWorkloadIdLensReviewsLensAliasImprovementsKey(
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

export function useGetWorkloadsWorkloadIdLensReviewsLensAliasImprovements<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdLensReviewsLensAliasImprovementsKey(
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
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workloads(params)
          .lensReviews(params2)
          .improvements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkloadsWorkloadIdLensReviewsLensAliasImprovements<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdLensReviewsLensAliasImprovementsKey(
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
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['improvements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workloads(params)
          .lensReviews(params2)
          .improvements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkloadsWorkloadIdLensReviewsKey(
  params: Parameters<typeof client.workloads>[0],
  options?: Parameters<ReturnType<typeof client.workloads>['lensReviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workloads', '/workloads/{WorkloadId}/lensReviews', params, keyArgs] as const
}

export function useGetWorkloadsWorkloadIdLensReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workloads>['lensReviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdLensReviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workloads(params).lensReviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkloadsWorkloadIdLensReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workloads>['lensReviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadsWorkloadIdLensReviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['lensReviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workloads(params).lensReviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLensesKey(options?: Parameters<typeof client.lenses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lenses', '/lenses', keyArgs] as const
}

export function useGetLenses<
  TError = Exclude<Awaited<ReturnType<typeof client.lenses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLensesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLenses<
  TError = Exclude<Awaited<ReturnType<typeof client.lenses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLensesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.lenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWorkloadsWorkloadIdMilestonesSummariesKey() {
  return ['workloads', '/workloads/{WorkloadId}/milestonesSummaries', 'POST'] as const
}

export function usePostWorkloadsWorkloadIdMilestonesSummaries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkloadsWorkloadIdMilestonesSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workloads>['milestonesSummaries']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.workloads>['milestonesSummaries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workloads(params)
          .milestonesSummaries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNotificationsKey() {
  return ['notifications', '/notifications', 'POST'] as const
}

export function usePostNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.notifications.post>[0]
      options?: Parameters<typeof client.notifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.notifications.post>[0]
        options?: Parameters<typeof client.notifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.notifications.post>[0]
            options?: Parameters<typeof client.notifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShareInvitationsKey(
  options?: Parameters<typeof client.shareInvitations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shareInvitations', '/shareInvitations', keyArgs] as const
}

export function useGetShareInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.shareInvitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shareInvitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShareInvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shareInvitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShareInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.shareInvitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shareInvitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShareInvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shareInvitations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shareInvitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsWorkloadArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{WorkloadArn}', params] as const
}

export function useGetTagsWorkloadArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsWorkloadArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsWorkloadArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsWorkloadArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsWorkloadArnKey() {
  return ['tags', '/tags/{WorkloadArn}', 'POST'] as const
}

export function usePostTagsWorkloadArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsWorkloadArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkloadsSummariesKey() {
  return ['workloadsSummaries', '/workloadsSummaries', 'POST'] as const
}

export function usePostWorkloadsSummaries<
  TError = Exclude<Awaited<ReturnType<typeof client.workloadsSummaries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.workloadsSummaries.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.workloadsSummaries.post>[0]
      options?: Parameters<typeof client.workloadsSummaries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkloadsSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.workloadsSummaries.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.workloadsSummaries.post>[0]
        options?: Parameters<typeof client.workloadsSummaries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.workloadsSummaries.post>[0]
            options?: Parameters<typeof client.workloadsSummaries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.workloadsSummaries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGlobalSettingsKey() {
  return ['global-settings', '/global-settings', 'PATCH'] as const
}

export function usePatchGlobalSettings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['patch']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['global-settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['global-settings']['patch']>[0]
      options?: Parameters<(typeof client)['global-settings']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGlobalSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['global-settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['global-settings']['patch']>[0]
        options?: Parameters<(typeof client)['global-settings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['global-settings']['patch']>[0]
            options?: Parameters<(typeof client)['global-settings']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['global-settings'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchShareInvitationsShareInvitationIdKey() {
  return ['shareInvitations', '/shareInvitations/{ShareInvitationId}', 'PATCH'] as const
}

export function usePatchShareInvitationsShareInvitationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shareInvitations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shareInvitations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shareInvitations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shareInvitations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.shareInvitations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchShareInvitationsShareInvitationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shareInvitations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shareInvitations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.shareInvitations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.shareInvitations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.shareInvitations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shareInvitations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWorkloadsWorkloadIdSharesShareIdKey() {
  return ['workloads', '/workloads/{WorkloadId}/shares/{ShareId}', 'PATCH'] as const
}

export function usePatchWorkloadsWorkloadIdSharesShareId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['shares']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWorkloadsWorkloadIdSharesShareIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workloads>['shares']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workloads(params)
          .shares(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutWorkloadsWorkloadIdLensReviewsLensAliasUpgradeKey() {
  return ['workloads', '/workloads/{WorkloadId}/lensReviews/{LensAlias}/upgrade', 'PUT'] as const
}

export function usePutWorkloadsWorkloadIdLensReviewsLensAliasUpgrade<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workloads>[0],
  params2: Parameters<ReturnType<typeof client.workloads>['lensReviews']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWorkloadsWorkloadIdLensReviewsLensAliasUpgradeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']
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
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workloads>['lensReviews']>['upgrade']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workloads(params)
          .lensReviews(params2)
          .upgrade.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
