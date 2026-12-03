import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCreateGroupKey() {
  return ['CreateGroup'] as const
}

export function getCreateSamplingRuleKey() {
  return ['CreateSamplingRule'] as const
}

export function getDeleteGroupKey() {
  return ['DeleteGroup'] as const
}

export function getDeleteResourcePolicyKey() {
  return ['DeleteResourcePolicy'] as const
}

export function getDeleteSamplingRuleKey() {
  return ['DeleteSamplingRule'] as const
}

export function getEncryptionConfigKey() {
  return ['EncryptionConfig'] as const
}

export function getGetGroupKey() {
  return ['GetGroup'] as const
}

export function getGetSamplingRulesKey() {
  return ['GetSamplingRules'] as const
}

export function getGroupsKey() {
  return ['Groups'] as const
}

export function getInsightKey() {
  return ['Insight'] as const
}

export function getInsightEventsKey() {
  return ['InsightEvents'] as const
}

export function getInsightImpactGraphKey() {
  return ['InsightImpactGraph'] as const
}

export function getInsightSummariesKey() {
  return ['InsightSummaries'] as const
}

export function getListResourcePoliciesKey() {
  return ['ListResourcePolicies'] as const
}

export function getListTagsForResourceKey() {
  return ['ListTagsForResource'] as const
}

export function getPutEncryptionConfigKey() {
  return ['PutEncryptionConfig'] as const
}

export function getPutResourcePolicyKey() {
  return ['PutResourcePolicy'] as const
}

export function getSamplingStatisticSummariesKey() {
  return ['SamplingStatisticSummaries'] as const
}

export function getSamplingTargetsKey() {
  return ['SamplingTargets'] as const
}

export function getServiceGraphKey() {
  return ['ServiceGraph'] as const
}

export function getTagResourceKey() {
  return ['TagResource'] as const
}

export function getTelemetryRecordsKey() {
  return ['TelemetryRecords'] as const
}

export function getTimeSeriesServiceStatisticsKey() {
  return ['TimeSeriesServiceStatistics'] as const
}

export function getTraceGraphKey() {
  return ['TraceGraph'] as const
}

export function getTraceSegmentsKey() {
  return ['TraceSegments'] as const
}

export function getTraceSummariesKey() {
  return ['TraceSummaries'] as const
}

export function getTracesKey() {
  return ['Traces'] as const
}

export function getUntagResourceKey() {
  return ['UntagResource'] as const
}

export function getUpdateGroupKey() {
  return ['UpdateGroup'] as const
}

export function getUpdateSamplingRuleKey() {
  return ['UpdateSamplingRule'] as const
}

export function getPostTracesKey() {
  return ['Traces', '/Traces', 'POST'] as const
}

export function usePostTraces<
  TError = Exclude<Awaited<ReturnType<typeof client.Traces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Traces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Traces.post>[0]
      options?: Parameters<typeof client.Traces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTracesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Traces.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Traces.post>[0]
        options?: Parameters<typeof client.Traces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Traces.post>[0]
            options?: Parameters<typeof client.Traces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Traces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateGroupKey() {
  return ['CreateGroup', '/CreateGroup', 'POST'] as const
}

export function usePostCreateGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateGroup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateGroup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateGroup.post>[0]
      options?: Parameters<typeof client.CreateGroup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateGroup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateGroup.post>[0]
        options?: Parameters<typeof client.CreateGroup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateGroup.post>[0]
            options?: Parameters<typeof client.CreateGroup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateGroup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateSamplingRuleKey() {
  return ['CreateSamplingRule', '/CreateSamplingRule', 'POST'] as const
}

export function usePostCreateSamplingRule<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateSamplingRule.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateSamplingRule.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateSamplingRule.post>[0]
      options?: Parameters<typeof client.CreateSamplingRule.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateSamplingRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateSamplingRule.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateSamplingRule.post>[0]
        options?: Parameters<typeof client.CreateSamplingRule.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateSamplingRule.post>[0]
            options?: Parameters<typeof client.CreateSamplingRule.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateSamplingRule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteGroupKey() {
  return ['DeleteGroup', '/DeleteGroup', 'POST'] as const
}

export function usePostDeleteGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteGroup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteGroup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteGroup.post>[0]
      options?: Parameters<typeof client.DeleteGroup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DeleteGroup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteGroup.post>[0]
        options?: Parameters<typeof client.DeleteGroup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteGroup.post>[0]
            options?: Parameters<typeof client.DeleteGroup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteGroup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteResourcePolicyKey() {
  return ['DeleteResourcePolicy', '/DeleteResourcePolicy', 'POST'] as const
}

export function usePostDeleteResourcePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteResourcePolicy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteResourcePolicy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteResourcePolicy.post>[0]
      options?: Parameters<typeof client.DeleteResourcePolicy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DeleteResourcePolicy.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteResourcePolicy.post>[0]
        options?: Parameters<typeof client.DeleteResourcePolicy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteResourcePolicy.post>[0]
            options?: Parameters<typeof client.DeleteResourcePolicy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteResourcePolicy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteSamplingRuleKey() {
  return ['DeleteSamplingRule', '/DeleteSamplingRule', 'POST'] as const
}

export function usePostDeleteSamplingRule<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteSamplingRule.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteSamplingRule.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteSamplingRule.post>[0]
      options?: Parameters<typeof client.DeleteSamplingRule.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteSamplingRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DeleteSamplingRule.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteSamplingRule.post>[0]
        options?: Parameters<typeof client.DeleteSamplingRule.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteSamplingRule.post>[0]
            options?: Parameters<typeof client.DeleteSamplingRule.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteSamplingRule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEncryptionConfigKey() {
  return ['EncryptionConfig', '/EncryptionConfig', 'POST'] as const
}

export function usePostEncryptionConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.EncryptionConfig.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.EncryptionConfig.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.EncryptionConfig.post>[0]
      options?: Parameters<typeof client.EncryptionConfig.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEncryptionConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.EncryptionConfig.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.EncryptionConfig.post>[0]
        options?: Parameters<typeof client.EncryptionConfig.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.EncryptionConfig.post>[0]
            options?: Parameters<typeof client.EncryptionConfig.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.EncryptionConfig.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetGroupKey() {
  return ['GetGroup', '/GetGroup', 'POST'] as const
}

export function usePostGetGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.GetGroup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetGroup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetGroup.post>[0]
      options?: Parameters<typeof client.GetGroup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetGroup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetGroup.post>[0]
        options?: Parameters<typeof client.GetGroup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetGroup.post>[0]
            options?: Parameters<typeof client.GetGroup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetGroup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsKey() {
  return ['Groups', '/Groups', 'POST'] as const
}

export function usePostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.Groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Groups.post>[0]
      options?: Parameters<typeof client.Groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Groups.post>[0]
        options?: Parameters<typeof client.Groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Groups.post>[0]
            options?: Parameters<typeof client.Groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInsightKey() {
  return ['Insight', '/Insight', 'POST'] as const
}

export function usePostInsight<
  TError = Exclude<Awaited<ReturnType<typeof client.Insight.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Insight.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Insight.post>[0]
      options?: Parameters<typeof client.Insight.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInsightKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Insight.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Insight.post>[0]
        options?: Parameters<typeof client.Insight.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Insight.post>[0]
            options?: Parameters<typeof client.Insight.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Insight.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInsightEventsKey() {
  return ['InsightEvents', '/InsightEvents', 'POST'] as const
}

export function usePostInsightEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.InsightEvents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.InsightEvents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.InsightEvents.post>[0]
      options?: Parameters<typeof client.InsightEvents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInsightEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.InsightEvents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.InsightEvents.post>[0]
        options?: Parameters<typeof client.InsightEvents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.InsightEvents.post>[0]
            options?: Parameters<typeof client.InsightEvents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.InsightEvents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInsightImpactGraphKey() {
  return ['InsightImpactGraph', '/InsightImpactGraph', 'POST'] as const
}

export function usePostInsightImpactGraph<
  TError = Exclude<Awaited<ReturnType<typeof client.InsightImpactGraph.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.InsightImpactGraph.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.InsightImpactGraph.post>[0]
      options?: Parameters<typeof client.InsightImpactGraph.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInsightImpactGraphKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.InsightImpactGraph.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.InsightImpactGraph.post>[0]
        options?: Parameters<typeof client.InsightImpactGraph.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.InsightImpactGraph.post>[0]
            options?: Parameters<typeof client.InsightImpactGraph.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.InsightImpactGraph.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInsightSummariesKey() {
  return ['InsightSummaries', '/InsightSummaries', 'POST'] as const
}

export function usePostInsightSummaries<
  TError = Exclude<Awaited<ReturnType<typeof client.InsightSummaries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.InsightSummaries.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.InsightSummaries.post>[0]
      options?: Parameters<typeof client.InsightSummaries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInsightSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.InsightSummaries.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.InsightSummaries.post>[0]
        options?: Parameters<typeof client.InsightSummaries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.InsightSummaries.post>[0]
            options?: Parameters<typeof client.InsightSummaries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.InsightSummaries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetSamplingRulesKey() {
  return ['GetSamplingRules', '/GetSamplingRules', 'POST'] as const
}

export function usePostGetSamplingRules<
  TError = Exclude<Awaited<ReturnType<typeof client.GetSamplingRules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetSamplingRules.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetSamplingRules.post>[0]
      options?: Parameters<typeof client.GetSamplingRules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetSamplingRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetSamplingRules.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetSamplingRules.post>[0]
        options?: Parameters<typeof client.GetSamplingRules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetSamplingRules.post>[0]
            options?: Parameters<typeof client.GetSamplingRules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetSamplingRules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSamplingStatisticSummariesKey() {
  return ['SamplingStatisticSummaries', '/SamplingStatisticSummaries', 'POST'] as const
}

export function usePostSamplingStatisticSummaries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.SamplingStatisticSummaries.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.SamplingStatisticSummaries.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SamplingStatisticSummaries.post>[0]
      options?: Parameters<typeof client.SamplingStatisticSummaries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSamplingStatisticSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.SamplingStatisticSummaries.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SamplingStatisticSummaries.post>[0]
        options?: Parameters<typeof client.SamplingStatisticSummaries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SamplingStatisticSummaries.post>[0]
            options?: Parameters<typeof client.SamplingStatisticSummaries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SamplingStatisticSummaries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSamplingTargetsKey() {
  return ['SamplingTargets', '/SamplingTargets', 'POST'] as const
}

export function usePostSamplingTargets<
  TError = Exclude<Awaited<ReturnType<typeof client.SamplingTargets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SamplingTargets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SamplingTargets.post>[0]
      options?: Parameters<typeof client.SamplingTargets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSamplingTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SamplingTargets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SamplingTargets.post>[0]
        options?: Parameters<typeof client.SamplingTargets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SamplingTargets.post>[0]
            options?: Parameters<typeof client.SamplingTargets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SamplingTargets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostServiceGraphKey() {
  return ['ServiceGraph', '/ServiceGraph', 'POST'] as const
}

export function usePostServiceGraph<
  TError = Exclude<Awaited<ReturnType<typeof client.ServiceGraph.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ServiceGraph.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ServiceGraph.post>[0]
      options?: Parameters<typeof client.ServiceGraph.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServiceGraphKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ServiceGraph.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ServiceGraph.post>[0]
        options?: Parameters<typeof client.ServiceGraph.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ServiceGraph.post>[0]
            options?: Parameters<typeof client.ServiceGraph.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ServiceGraph.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTimeSeriesServiceStatisticsKey() {
  return ['TimeSeriesServiceStatistics', '/TimeSeriesServiceStatistics', 'POST'] as const
}

export function usePostTimeSeriesServiceStatistics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.TimeSeriesServiceStatistics.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.TimeSeriesServiceStatistics.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TimeSeriesServiceStatistics.post>[0]
      options?: Parameters<typeof client.TimeSeriesServiceStatistics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTimeSeriesServiceStatisticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.TimeSeriesServiceStatistics.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TimeSeriesServiceStatistics.post>[0]
        options?: Parameters<typeof client.TimeSeriesServiceStatistics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TimeSeriesServiceStatistics.post>[0]
            options?: Parameters<typeof client.TimeSeriesServiceStatistics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TimeSeriesServiceStatistics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTraceGraphKey() {
  return ['TraceGraph', '/TraceGraph', 'POST'] as const
}

export function usePostTraceGraph<
  TError = Exclude<Awaited<ReturnType<typeof client.TraceGraph.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TraceGraph.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TraceGraph.post>[0]
      options?: Parameters<typeof client.TraceGraph.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTraceGraphKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TraceGraph.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TraceGraph.post>[0]
        options?: Parameters<typeof client.TraceGraph.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TraceGraph.post>[0]
            options?: Parameters<typeof client.TraceGraph.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TraceGraph.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTraceSummariesKey() {
  return ['TraceSummaries', '/TraceSummaries', 'POST'] as const
}

export function usePostTraceSummaries<
  TError = Exclude<Awaited<ReturnType<typeof client.TraceSummaries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TraceSummaries.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TraceSummaries.post>[0]
      options?: Parameters<typeof client.TraceSummaries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTraceSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TraceSummaries.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TraceSummaries.post>[0]
        options?: Parameters<typeof client.TraceSummaries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TraceSummaries.post>[0]
            options?: Parameters<typeof client.TraceSummaries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TraceSummaries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListResourcePoliciesKey() {
  return ['ListResourcePolicies', '/ListResourcePolicies', 'POST'] as const
}

export function usePostListResourcePolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.ListResourcePolicies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListResourcePolicies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListResourcePolicies.post>[0]
      options?: Parameters<typeof client.ListResourcePolicies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListResourcePoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListResourcePolicies.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListResourcePolicies.post>[0]
        options?: Parameters<typeof client.ListResourcePolicies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListResourcePolicies.post>[0]
            options?: Parameters<typeof client.ListResourcePolicies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListResourcePolicies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListTagsForResourceKey() {
  return ['ListTagsForResource', '/ListTagsForResource', 'POST'] as const
}

export function usePostListTagsForResource<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTagsForResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListTagsForResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListTagsForResource.post>[0]
      options?: Parameters<typeof client.ListTagsForResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListTagsForResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListTagsForResource.post>[0]
        options?: Parameters<typeof client.ListTagsForResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListTagsForResource.post>[0]
            options?: Parameters<typeof client.ListTagsForResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListTagsForResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPutEncryptionConfigKey() {
  return ['PutEncryptionConfig', '/PutEncryptionConfig', 'POST'] as const
}

export function usePostPutEncryptionConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.PutEncryptionConfig.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PutEncryptionConfig.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PutEncryptionConfig.post>[0]
      options?: Parameters<typeof client.PutEncryptionConfig.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPutEncryptionConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PutEncryptionConfig.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PutEncryptionConfig.post>[0]
        options?: Parameters<typeof client.PutEncryptionConfig.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PutEncryptionConfig.post>[0]
            options?: Parameters<typeof client.PutEncryptionConfig.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.PutEncryptionConfig.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPutResourcePolicyKey() {
  return ['PutResourcePolicy', '/PutResourcePolicy', 'POST'] as const
}

export function usePostPutResourcePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.PutResourcePolicy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PutResourcePolicy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PutResourcePolicy.post>[0]
      options?: Parameters<typeof client.PutResourcePolicy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPutResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PutResourcePolicy.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PutResourcePolicy.post>[0]
        options?: Parameters<typeof client.PutResourcePolicy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PutResourcePolicy.post>[0]
            options?: Parameters<typeof client.PutResourcePolicy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.PutResourcePolicy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTelemetryRecordsKey() {
  return ['TelemetryRecords', '/TelemetryRecords', 'POST'] as const
}

export function usePostTelemetryRecords<
  TError = Exclude<Awaited<ReturnType<typeof client.TelemetryRecords.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TelemetryRecords.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TelemetryRecords.post>[0]
      options?: Parameters<typeof client.TelemetryRecords.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTelemetryRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TelemetryRecords.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TelemetryRecords.post>[0]
        options?: Parameters<typeof client.TelemetryRecords.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TelemetryRecords.post>[0]
            options?: Parameters<typeof client.TelemetryRecords.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TelemetryRecords.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTraceSegmentsKey() {
  return ['TraceSegments', '/TraceSegments', 'POST'] as const
}

export function usePostTraceSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.TraceSegments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TraceSegments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TraceSegments.post>[0]
      options?: Parameters<typeof client.TraceSegments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTraceSegmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TraceSegments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TraceSegments.post>[0]
        options?: Parameters<typeof client.TraceSegments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TraceSegments.post>[0]
            options?: Parameters<typeof client.TraceSegments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TraceSegments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagResourceKey() {
  return ['TagResource', '/TagResource', 'POST'] as const
}

export function usePostTagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.TagResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TagResource.post>[0]
      options?: Parameters<typeof client.TagResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TagResource.post>[0]
        options?: Parameters<typeof client.TagResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TagResource.post>[0]
            options?: Parameters<typeof client.TagResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TagResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUntagResourceKey() {
  return ['UntagResource', '/UntagResource', 'POST'] as const
}

export function usePostUntagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.UntagResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UntagResource.post>[0]
      options?: Parameters<typeof client.UntagResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UntagResource.post>[0]
        options?: Parameters<typeof client.UntagResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UntagResource.post>[0]
            options?: Parameters<typeof client.UntagResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UntagResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateGroupKey() {
  return ['UpdateGroup', '/UpdateGroup', 'POST'] as const
}

export function usePostUpdateGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateGroup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UpdateGroup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateGroup.post>[0]
      options?: Parameters<typeof client.UpdateGroup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UpdateGroup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateGroup.post>[0]
        options?: Parameters<typeof client.UpdateGroup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateGroup.post>[0]
            options?: Parameters<typeof client.UpdateGroup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateGroup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateSamplingRuleKey() {
  return ['UpdateSamplingRule', '/UpdateSamplingRule', 'POST'] as const
}

export function usePostUpdateSamplingRule<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateSamplingRule.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UpdateSamplingRule.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateSamplingRule.post>[0]
      options?: Parameters<typeof client.UpdateSamplingRule.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateSamplingRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UpdateSamplingRule.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateSamplingRule.post>[0]
        options?: Parameters<typeof client.UpdateSamplingRule.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateSamplingRule.post>[0]
            options?: Parameters<typeof client.UpdateSamplingRule.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateSamplingRule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
