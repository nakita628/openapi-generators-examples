import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostTracesMutationKey() {
  return ['Traces', '/Traces', 'POST'] as const
}

export function getPostTracesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Traces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Traces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Traces.post>[0]
      options?: Parameters<typeof client.Traces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTracesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Traces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTraces<
  TError = Exclude<Awaited<ReturnType<typeof client.Traces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Traces.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Traces.post>[0]
            options?: Parameters<typeof client.Traces.post>[1]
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
    const mutationDefaults = getPostTracesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateGroupMutationKey() {
  return ['CreateGroup', '/CreateGroup', 'POST'] as const
}

export function getPostCreateGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateGroup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateGroup.post>[0]
      options?: Parameters<typeof client.CreateGroup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateGroup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CreateGroup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CreateGroup.post>[0]
            options?: Parameters<typeof client.CreateGroup.post>[1]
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
    const mutationDefaults = getPostCreateGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateSamplingRuleMutationKey() {
  return ['CreateSamplingRule', '/CreateSamplingRule', 'POST'] as const
}

export function getPostCreateSamplingRuleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateSamplingRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateSamplingRule.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateSamplingRule.post>[0]
      options?: Parameters<typeof client.CreateSamplingRule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateSamplingRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateSamplingRule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateSamplingRule<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateSamplingRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CreateSamplingRule.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CreateSamplingRule.post>[0]
            options?: Parameters<typeof client.CreateSamplingRule.post>[1]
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
    const mutationDefaults = getPostCreateSamplingRuleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteGroupMutationKey() {
  return ['DeleteGroup', '/DeleteGroup', 'POST'] as const
}

export function getPostDeleteGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteGroup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteGroup.post>[0]
      options?: Parameters<typeof client.DeleteGroup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteGroup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.DeleteGroup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteGroup.post>[0]
            options?: Parameters<typeof client.DeleteGroup.post>[1]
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
    const mutationDefaults = getPostDeleteGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteResourcePolicyMutationKey() {
  return ['DeleteResourcePolicy', '/DeleteResourcePolicy', 'POST'] as const
}

export function getPostDeleteResourcePolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteResourcePolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteResourcePolicy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteResourcePolicy.post>[0]
      options?: Parameters<typeof client.DeleteResourcePolicy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteResourcePolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteResourcePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteResourcePolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeleteResourcePolicy.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteResourcePolicy.post>[0]
            options?: Parameters<typeof client.DeleteResourcePolicy.post>[1]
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
    const mutationDefaults = getPostDeleteResourcePolicyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteSamplingRuleMutationKey() {
  return ['DeleteSamplingRule', '/DeleteSamplingRule', 'POST'] as const
}

export function getPostDeleteSamplingRuleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteSamplingRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteSamplingRule.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteSamplingRule.post>[0]
      options?: Parameters<typeof client.DeleteSamplingRule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteSamplingRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteSamplingRule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteSamplingRule<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteSamplingRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeleteSamplingRule.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteSamplingRule.post>[0]
            options?: Parameters<typeof client.DeleteSamplingRule.post>[1]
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
    const mutationDefaults = getPostDeleteSamplingRuleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEncryptionConfigMutationKey() {
  return ['EncryptionConfig', '/EncryptionConfig', 'POST'] as const
}

export function getPostEncryptionConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.EncryptionConfig.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.EncryptionConfig.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.EncryptionConfig.post>[0]
      options?: Parameters<typeof client.EncryptionConfig.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEncryptionConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.EncryptionConfig.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEncryptionConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.EncryptionConfig.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.EncryptionConfig.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.EncryptionConfig.post>[0]
            options?: Parameters<typeof client.EncryptionConfig.post>[1]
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
    const mutationDefaults = getPostEncryptionConfigMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetGroupMutationKey() {
  return ['GetGroup', '/GetGroup', 'POST'] as const
}

export function getPostGetGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetGroup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetGroup.post>[0]
      options?: Parameters<typeof client.GetGroup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetGroup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.GetGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GetGroup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GetGroup.post>[0]
            options?: Parameters<typeof client.GetGroup.post>[1]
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
    const mutationDefaults = getPostGetGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGroupsMutationKey() {
  return ['Groups', '/Groups', 'POST'] as const
}

export function getPostGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Groups.post>[0]
      options?: Parameters<typeof client.Groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.Groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Groups.post>[0]
            options?: Parameters<typeof client.Groups.post>[1]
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
    const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInsightMutationKey() {
  return ['Insight', '/Insight', 'POST'] as const
}

export function getPostInsightMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Insight.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Insight.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Insight.post>[0]
      options?: Parameters<typeof client.Insight.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInsightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Insight.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInsight<
  TError = Exclude<Awaited<ReturnType<typeof client.Insight.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Insight.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Insight.post>[0]
            options?: Parameters<typeof client.Insight.post>[1]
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
    const mutationDefaults = getPostInsightMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInsightEventsMutationKey() {
  return ['InsightEvents', '/InsightEvents', 'POST'] as const
}

export function getPostInsightEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.InsightEvents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.InsightEvents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.InsightEvents.post>[0]
      options?: Parameters<typeof client.InsightEvents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInsightEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.InsightEvents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInsightEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.InsightEvents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.InsightEvents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.InsightEvents.post>[0]
            options?: Parameters<typeof client.InsightEvents.post>[1]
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
    const mutationDefaults = getPostInsightEventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInsightImpactGraphMutationKey() {
  return ['InsightImpactGraph', '/InsightImpactGraph', 'POST'] as const
}

export function getPostInsightImpactGraphMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.InsightImpactGraph.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.InsightImpactGraph.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.InsightImpactGraph.post>[0]
      options?: Parameters<typeof client.InsightImpactGraph.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInsightImpactGraphMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.InsightImpactGraph.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInsightImpactGraph<
  TError = Exclude<Awaited<ReturnType<typeof client.InsightImpactGraph.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.InsightImpactGraph.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.InsightImpactGraph.post>[0]
            options?: Parameters<typeof client.InsightImpactGraph.post>[1]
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
    const mutationDefaults = getPostInsightImpactGraphMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInsightSummariesMutationKey() {
  return ['InsightSummaries', '/InsightSummaries', 'POST'] as const
}

export function getPostInsightSummariesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.InsightSummaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.InsightSummaries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.InsightSummaries.post>[0]
      options?: Parameters<typeof client.InsightSummaries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInsightSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.InsightSummaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInsightSummaries<
  TError = Exclude<Awaited<ReturnType<typeof client.InsightSummaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.InsightSummaries.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.InsightSummaries.post>[0]
            options?: Parameters<typeof client.InsightSummaries.post>[1]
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
    const mutationDefaults = getPostInsightSummariesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetSamplingRulesMutationKey() {
  return ['GetSamplingRules', '/GetSamplingRules', 'POST'] as const
}

export function getPostGetSamplingRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetSamplingRules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetSamplingRules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetSamplingRules.post>[0]
      options?: Parameters<typeof client.GetSamplingRules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetSamplingRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetSamplingRules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetSamplingRules<
  TError = Exclude<Awaited<ReturnType<typeof client.GetSamplingRules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetSamplingRules.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetSamplingRules.post>[0]
            options?: Parameters<typeof client.GetSamplingRules.post>[1]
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
    const mutationDefaults = getPostGetSamplingRulesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSamplingStatisticSummariesMutationKey() {
  return ['SamplingStatisticSummaries', '/SamplingStatisticSummaries', 'POST'] as const
}

export function getPostSamplingStatisticSummariesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.SamplingStatisticSummaries.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.SamplingStatisticSummaries.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.SamplingStatisticSummaries.post>[0]
      options?: Parameters<typeof client.SamplingStatisticSummaries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSamplingStatisticSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SamplingStatisticSummaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSamplingStatisticSummaries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.SamplingStatisticSummaries.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SamplingStatisticSummaries.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.SamplingStatisticSummaries.post>[0]
            options?: Parameters<typeof client.SamplingStatisticSummaries.post>[1]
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
    const mutationDefaults = getPostSamplingStatisticSummariesMutationOptions<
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

export function getPostSamplingTargetsMutationKey() {
  return ['SamplingTargets', '/SamplingTargets', 'POST'] as const
}

export function getPostSamplingTargetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SamplingTargets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SamplingTargets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SamplingTargets.post>[0]
      options?: Parameters<typeof client.SamplingTargets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSamplingTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SamplingTargets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSamplingTargets<
  TError = Exclude<Awaited<ReturnType<typeof client.SamplingTargets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SamplingTargets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SamplingTargets.post>[0]
            options?: Parameters<typeof client.SamplingTargets.post>[1]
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
    const mutationDefaults = getPostSamplingTargetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostServiceGraphMutationKey() {
  return ['ServiceGraph', '/ServiceGraph', 'POST'] as const
}

export function getPostServiceGraphMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ServiceGraph.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ServiceGraph.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ServiceGraph.post>[0]
      options?: Parameters<typeof client.ServiceGraph.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServiceGraphMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ServiceGraph.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostServiceGraph<
  TError = Exclude<Awaited<ReturnType<typeof client.ServiceGraph.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ServiceGraph.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ServiceGraph.post>[0]
            options?: Parameters<typeof client.ServiceGraph.post>[1]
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
    const mutationDefaults = getPostServiceGraphMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTimeSeriesServiceStatisticsMutationKey() {
  return ['TimeSeriesServiceStatistics', '/TimeSeriesServiceStatistics', 'POST'] as const
}

export function getPostTimeSeriesServiceStatisticsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.TimeSeriesServiceStatistics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.TimeSeriesServiceStatistics.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.TimeSeriesServiceStatistics.post>[0]
      options?: Parameters<typeof client.TimeSeriesServiceStatistics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimeSeriesServiceStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TimeSeriesServiceStatistics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTimeSeriesServiceStatistics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.TimeSeriesServiceStatistics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.TimeSeriesServiceStatistics.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.TimeSeriesServiceStatistics.post>[0]
            options?: Parameters<typeof client.TimeSeriesServiceStatistics.post>[1]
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
    const mutationDefaults = getPostTimeSeriesServiceStatisticsMutationOptions<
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

export function getPostTraceGraphMutationKey() {
  return ['TraceGraph', '/TraceGraph', 'POST'] as const
}

export function getPostTraceGraphMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TraceGraph.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TraceGraph.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TraceGraph.post>[0]
      options?: Parameters<typeof client.TraceGraph.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTraceGraphMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TraceGraph.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTraceGraph<
  TError = Exclude<Awaited<ReturnType<typeof client.TraceGraph.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.TraceGraph.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.TraceGraph.post>[0]
            options?: Parameters<typeof client.TraceGraph.post>[1]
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
    const mutationDefaults = getPostTraceGraphMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTraceSummariesMutationKey() {
  return ['TraceSummaries', '/TraceSummaries', 'POST'] as const
}

export function getPostTraceSummariesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TraceSummaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TraceSummaries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TraceSummaries.post>[0]
      options?: Parameters<typeof client.TraceSummaries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTraceSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TraceSummaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTraceSummaries<
  TError = Exclude<Awaited<ReturnType<typeof client.TraceSummaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.TraceSummaries.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.TraceSummaries.post>[0]
            options?: Parameters<typeof client.TraceSummaries.post>[1]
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
    const mutationDefaults = getPostTraceSummariesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListResourcePoliciesMutationKey() {
  return ['ListResourcePolicies', '/ListResourcePolicies', 'POST'] as const
}

export function getPostListResourcePoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListResourcePolicies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListResourcePolicies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListResourcePolicies.post>[0]
      options?: Parameters<typeof client.ListResourcePolicies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListResourcePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListResourcePolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListResourcePolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.ListResourcePolicies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListResourcePolicies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListResourcePolicies.post>[0]
            options?: Parameters<typeof client.ListResourcePolicies.post>[1]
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
    const mutationDefaults = getPostListResourcePoliciesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListTagsForResourceMutationKey() {
  return ['ListTagsForResource', '/ListTagsForResource', 'POST'] as const
}

export function getPostListTagsForResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTagsForResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListTagsForResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListTagsForResource.post>[0]
      options?: Parameters<typeof client.ListTagsForResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListTagsForResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListTagsForResource<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTagsForResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListTagsForResource.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListTagsForResource.post>[0]
            options?: Parameters<typeof client.ListTagsForResource.post>[1]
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
    const mutationDefaults = getPostListTagsForResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPutEncryptionConfigMutationKey() {
  return ['PutEncryptionConfig', '/PutEncryptionConfig', 'POST'] as const
}

export function getPostPutEncryptionConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PutEncryptionConfig.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PutEncryptionConfig.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PutEncryptionConfig.post>[0]
      options?: Parameters<typeof client.PutEncryptionConfig.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPutEncryptionConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PutEncryptionConfig.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPutEncryptionConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.PutEncryptionConfig.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.PutEncryptionConfig.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.PutEncryptionConfig.post>[0]
            options?: Parameters<typeof client.PutEncryptionConfig.post>[1]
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
    const mutationDefaults = getPostPutEncryptionConfigMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPutResourcePolicyMutationKey() {
  return ['PutResourcePolicy', '/PutResourcePolicy', 'POST'] as const
}

export function getPostPutResourcePolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PutResourcePolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PutResourcePolicy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PutResourcePolicy.post>[0]
      options?: Parameters<typeof client.PutResourcePolicy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPutResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PutResourcePolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPutResourcePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.PutResourcePolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.PutResourcePolicy.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.PutResourcePolicy.post>[0]
            options?: Parameters<typeof client.PutResourcePolicy.post>[1]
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
    const mutationDefaults = getPostPutResourcePolicyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTelemetryRecordsMutationKey() {
  return ['TelemetryRecords', '/TelemetryRecords', 'POST'] as const
}

export function getPostTelemetryRecordsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TelemetryRecords.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TelemetryRecords.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TelemetryRecords.post>[0]
      options?: Parameters<typeof client.TelemetryRecords.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTelemetryRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TelemetryRecords.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTelemetryRecords<
  TError = Exclude<Awaited<ReturnType<typeof client.TelemetryRecords.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.TelemetryRecords.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.TelemetryRecords.post>[0]
            options?: Parameters<typeof client.TelemetryRecords.post>[1]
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
    const mutationDefaults = getPostTelemetryRecordsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTraceSegmentsMutationKey() {
  return ['TraceSegments', '/TraceSegments', 'POST'] as const
}

export function getPostTraceSegmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TraceSegments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TraceSegments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TraceSegments.post>[0]
      options?: Parameters<typeof client.TraceSegments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTraceSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TraceSegments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTraceSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.TraceSegments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.TraceSegments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.TraceSegments.post>[0]
            options?: Parameters<typeof client.TraceSegments.post>[1]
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
    const mutationDefaults = getPostTraceSegmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTagResourceMutationKey() {
  return ['TagResource', '/TagResource', 'POST'] as const
}

export function getPostTagResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TagResource.post>[0]
      options?: Parameters<typeof client.TagResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TagResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.TagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.TagResource.post>[0]
            options?: Parameters<typeof client.TagResource.post>[1]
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
    const mutationDefaults = getPostTagResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUntagResourceMutationKey() {
  return ['UntagResource', '/UntagResource', 'POST'] as const
}

export function getPostUntagResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UntagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UntagResource.post>[0]
      options?: Parameters<typeof client.UntagResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UntagResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUntagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.UntagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.UntagResource.post>[0]
            options?: Parameters<typeof client.UntagResource.post>[1]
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
    const mutationDefaults = getPostUntagResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateGroupMutationKey() {
  return ['UpdateGroup', '/UpdateGroup', 'POST'] as const
}

export function getPostUpdateGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateGroup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateGroup.post>[0]
      options?: Parameters<typeof client.UpdateGroup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateGroup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.UpdateGroup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateGroup.post>[0]
            options?: Parameters<typeof client.UpdateGroup.post>[1]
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
    const mutationDefaults = getPostUpdateGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateSamplingRuleMutationKey() {
  return ['UpdateSamplingRule', '/UpdateSamplingRule', 'POST'] as const
}

export function getPostUpdateSamplingRuleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateSamplingRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateSamplingRule.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateSamplingRule.post>[0]
      options?: Parameters<typeof client.UpdateSamplingRule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateSamplingRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateSamplingRule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateSamplingRule<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateSamplingRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.UpdateSamplingRule.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateSamplingRule.post>[0]
            options?: Parameters<typeof client.UpdateSamplingRule.post>[1]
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
    const mutationDefaults = getPostUpdateSamplingRuleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
