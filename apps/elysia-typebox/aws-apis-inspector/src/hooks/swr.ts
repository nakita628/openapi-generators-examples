import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetInspectorServiceAddAttributesToFindingsKey() {
  return ['#X-Amz-Target=InspectorService.AddAttributesToFindings'] as const
}

export function getXAmzTargetInspectorServiceCreateAssessmentTargetKey() {
  return ['#X-Amz-Target=InspectorService.CreateAssessmentTarget'] as const
}

export function getXAmzTargetInspectorServiceCreateAssessmentTemplateKey() {
  return ['#X-Amz-Target=InspectorService.CreateAssessmentTemplate'] as const
}

export function getXAmzTargetInspectorServiceCreateExclusionsPreviewKey() {
  return ['#X-Amz-Target=InspectorService.CreateExclusionsPreview'] as const
}

export function getXAmzTargetInspectorServiceCreateResourceGroupKey() {
  return ['#X-Amz-Target=InspectorService.CreateResourceGroup'] as const
}

export function getXAmzTargetInspectorServiceDeleteAssessmentRunKey() {
  return ['#X-Amz-Target=InspectorService.DeleteAssessmentRun'] as const
}

export function getXAmzTargetInspectorServiceDeleteAssessmentTargetKey() {
  return ['#X-Amz-Target=InspectorService.DeleteAssessmentTarget'] as const
}

export function getXAmzTargetInspectorServiceDeleteAssessmentTemplateKey() {
  return ['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate'] as const
}

export function getXAmzTargetInspectorServiceDescribeAssessmentRunsKey() {
  return ['#X-Amz-Target=InspectorService.DescribeAssessmentRuns'] as const
}

export function getXAmzTargetInspectorServiceDescribeAssessmentTargetsKey() {
  return ['#X-Amz-Target=InspectorService.DescribeAssessmentTargets'] as const
}

export function getXAmzTargetInspectorServiceDescribeAssessmentTemplatesKey() {
  return ['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates'] as const
}

export function getXAmzTargetInspectorServiceDescribeCrossAccountAccessRoleKey() {
  return ['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole'] as const
}

export function getXAmzTargetInspectorServiceDescribeExclusionsKey() {
  return ['#X-Amz-Target=InspectorService.DescribeExclusions'] as const
}

export function getXAmzTargetInspectorServiceDescribeFindingsKey() {
  return ['#X-Amz-Target=InspectorService.DescribeFindings'] as const
}

export function getXAmzTargetInspectorServiceDescribeResourceGroupsKey() {
  return ['#X-Amz-Target=InspectorService.DescribeResourceGroups'] as const
}

export function getXAmzTargetInspectorServiceDescribeRulesPackagesKey() {
  return ['#X-Amz-Target=InspectorService.DescribeRulesPackages'] as const
}

export function getXAmzTargetInspectorServiceGetAssessmentReportKey() {
  return ['#X-Amz-Target=InspectorService.GetAssessmentReport'] as const
}

export function getXAmzTargetInspectorServiceGetExclusionsPreviewKey() {
  return ['#X-Amz-Target=InspectorService.GetExclusionsPreview'] as const
}

export function getXAmzTargetInspectorServiceGetTelemetryMetadataKey() {
  return ['#X-Amz-Target=InspectorService.GetTelemetryMetadata'] as const
}

export function getXAmzTargetInspectorServiceListAssessmentRunAgentsKey() {
  return ['#X-Amz-Target=InspectorService.ListAssessmentRunAgents'] as const
}

export function getXAmzTargetInspectorServiceListAssessmentRunsKey() {
  return ['#X-Amz-Target=InspectorService.ListAssessmentRuns'] as const
}

export function getXAmzTargetInspectorServiceListAssessmentTargetsKey() {
  return ['#X-Amz-Target=InspectorService.ListAssessmentTargets'] as const
}

export function getXAmzTargetInspectorServiceListAssessmentTemplatesKey() {
  return ['#X-Amz-Target=InspectorService.ListAssessmentTemplates'] as const
}

export function getXAmzTargetInspectorServiceListEventSubscriptionsKey() {
  return ['#X-Amz-Target=InspectorService.ListEventSubscriptions'] as const
}

export function getXAmzTargetInspectorServiceListExclusionsKey() {
  return ['#X-Amz-Target=InspectorService.ListExclusions'] as const
}

export function getXAmzTargetInspectorServiceListFindingsKey() {
  return ['#X-Amz-Target=InspectorService.ListFindings'] as const
}

export function getXAmzTargetInspectorServiceListRulesPackagesKey() {
  return ['#X-Amz-Target=InspectorService.ListRulesPackages'] as const
}

export function getXAmzTargetInspectorServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=InspectorService.ListTagsForResource'] as const
}

export function getXAmzTargetInspectorServicePreviewAgentsKey() {
  return ['#X-Amz-Target=InspectorService.PreviewAgents'] as const
}

export function getXAmzTargetInspectorServiceRegisterCrossAccountAccessRoleKey() {
  return ['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole'] as const
}

export function getXAmzTargetInspectorServiceRemoveAttributesFromFindingsKey() {
  return ['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings'] as const
}

export function getXAmzTargetInspectorServiceSetTagsForResourceKey() {
  return ['#X-Amz-Target=InspectorService.SetTagsForResource'] as const
}

export function getXAmzTargetInspectorServiceStartAssessmentRunKey() {
  return ['#X-Amz-Target=InspectorService.StartAssessmentRun'] as const
}

export function getXAmzTargetInspectorServiceStopAssessmentRunKey() {
  return ['#X-Amz-Target=InspectorService.StopAssessmentRun'] as const
}

export function getXAmzTargetInspectorServiceSubscribeToEventKey() {
  return ['#X-Amz-Target=InspectorService.SubscribeToEvent'] as const
}

export function getXAmzTargetInspectorServiceUnsubscribeFromEventKey() {
  return ['#X-Amz-Target=InspectorService.UnsubscribeFromEvent'] as const
}

export function getXAmzTargetInspectorServiceUpdateAssessmentTargetKey() {
  return ['#X-Amz-Target=InspectorService.UpdateAssessmentTarget'] as const
}

export function getPostXAmzTargetInspectorServiceAddAttributesToFindingsKey() {
  return [
    '#X-Amz-Target=InspectorService.AddAttributesToFindings',
    '/#X-Amz-Target=InspectorService.AddAttributesToFindings',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceAddAttributesToFindings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceAddAttributesToFindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.AddAttributesToFindings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceCreateAssessmentTargetKey() {
  return [
    '#X-Amz-Target=InspectorService.CreateAssessmentTarget',
    '/#X-Amz-Target=InspectorService.CreateAssessmentTarget',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceCreateAssessmentTarget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceCreateAssessmentTargetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.CreateAssessmentTarget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceCreateAssessmentTemplateKey() {
  return [
    '#X-Amz-Target=InspectorService.CreateAssessmentTemplate',
    '/#X-Amz-Target=InspectorService.CreateAssessmentTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceCreateAssessmentTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceCreateAssessmentTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.CreateAssessmentTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceCreateExclusionsPreviewKey() {
  return [
    '#X-Amz-Target=InspectorService.CreateExclusionsPreview',
    '/#X-Amz-Target=InspectorService.CreateExclusionsPreview',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceCreateExclusionsPreview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceCreateExclusionsPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.CreateExclusionsPreview'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceCreateResourceGroupKey() {
  return [
    '#X-Amz-Target=InspectorService.CreateResourceGroup',
    '/#X-Amz-Target=InspectorService.CreateResourceGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceCreateResourceGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceCreateResourceGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.CreateResourceGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceDeleteAssessmentRunKey() {
  return [
    '#X-Amz-Target=InspectorService.DeleteAssessmentRun',
    '/#X-Amz-Target=InspectorService.DeleteAssessmentRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceDeleteAssessmentRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceDeleteAssessmentRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.DeleteAssessmentRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceDeleteAssessmentTargetKey() {
  return [
    '#X-Amz-Target=InspectorService.DeleteAssessmentTarget',
    '/#X-Amz-Target=InspectorService.DeleteAssessmentTarget',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceDeleteAssessmentTarget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceDeleteAssessmentTargetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.DeleteAssessmentTarget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceDeleteAssessmentTemplateKey() {
  return [
    '#X-Amz-Target=InspectorService.DeleteAssessmentTemplate',
    '/#X-Amz-Target=InspectorService.DeleteAssessmentTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceDeleteAssessmentTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceDeleteAssessmentTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.DeleteAssessmentTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceDescribeAssessmentRunsKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeAssessmentRuns',
    '/#X-Amz-Target=InspectorService.DescribeAssessmentRuns',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceDescribeAssessmentRuns<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceDescribeAssessmentRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.DescribeAssessmentRuns'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceDescribeAssessmentTargetsKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeAssessmentTargets',
    '/#X-Amz-Target=InspectorService.DescribeAssessmentTargets',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceDescribeAssessmentTargets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceDescribeAssessmentTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.DescribeAssessmentTargets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceDescribeAssessmentTemplatesKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeAssessmentTemplates',
    '/#X-Amz-Target=InspectorService.DescribeAssessmentTemplates',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceDescribeAssessmentTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceDescribeAssessmentTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.DescribeAssessmentTemplates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceDescribeCrossAccountAccessRoleKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole',
    '/#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceDescribeCrossAccountAccessRole<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceDescribeCrossAccountAccessRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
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
            body?: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceDescribeExclusionsKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeExclusions',
    '/#X-Amz-Target=InspectorService.DescribeExclusions',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceDescribeExclusions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceDescribeExclusionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.DescribeExclusions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceDescribeFindingsKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeFindings',
    '/#X-Amz-Target=InspectorService.DescribeFindings',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceDescribeFindings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceDescribeFindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.DescribeFindings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceDescribeResourceGroupsKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeResourceGroups',
    '/#X-Amz-Target=InspectorService.DescribeResourceGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceDescribeResourceGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceDescribeResourceGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.DescribeResourceGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceDescribeRulesPackagesKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeRulesPackages',
    '/#X-Amz-Target=InspectorService.DescribeRulesPackages',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceDescribeRulesPackages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceDescribeRulesPackagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.DescribeRulesPackages'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceGetAssessmentReportKey() {
  return [
    '#X-Amz-Target=InspectorService.GetAssessmentReport',
    '/#X-Amz-Target=InspectorService.GetAssessmentReport',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceGetAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceGetAssessmentReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.GetAssessmentReport'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceGetExclusionsPreviewKey() {
  return [
    '#X-Amz-Target=InspectorService.GetExclusionsPreview',
    '/#X-Amz-Target=InspectorService.GetExclusionsPreview',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceGetExclusionsPreview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceGetExclusionsPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.GetExclusionsPreview'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceGetTelemetryMetadataKey() {
  return [
    '#X-Amz-Target=InspectorService.GetTelemetryMetadata',
    '/#X-Amz-Target=InspectorService.GetTelemetryMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceGetTelemetryMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceGetTelemetryMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.GetTelemetryMetadata'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceListAssessmentRunAgentsKey() {
  return [
    '#X-Amz-Target=InspectorService.ListAssessmentRunAgents',
    '/#X-Amz-Target=InspectorService.ListAssessmentRunAgents',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceListAssessmentRunAgents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceListAssessmentRunAgentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.ListAssessmentRunAgents'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceListAssessmentRunsKey() {
  return [
    '#X-Amz-Target=InspectorService.ListAssessmentRuns',
    '/#X-Amz-Target=InspectorService.ListAssessmentRuns',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceListAssessmentRuns<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceListAssessmentRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.ListAssessmentRuns'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceListAssessmentTargetsKey() {
  return [
    '#X-Amz-Target=InspectorService.ListAssessmentTargets',
    '/#X-Amz-Target=InspectorService.ListAssessmentTargets',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceListAssessmentTargets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceListAssessmentTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.ListAssessmentTargets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceListAssessmentTemplatesKey() {
  return [
    '#X-Amz-Target=InspectorService.ListAssessmentTemplates',
    '/#X-Amz-Target=InspectorService.ListAssessmentTemplates',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceListAssessmentTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceListAssessmentTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.ListAssessmentTemplates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceListEventSubscriptionsKey() {
  return [
    '#X-Amz-Target=InspectorService.ListEventSubscriptions',
    '/#X-Amz-Target=InspectorService.ListEventSubscriptions',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceListEventSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceListEventSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.ListEventSubscriptions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceListExclusionsKey() {
  return [
    '#X-Amz-Target=InspectorService.ListExclusions',
    '/#X-Amz-Target=InspectorService.ListExclusions',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceListExclusions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceListExclusionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=InspectorService.ListExclusions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceListFindingsKey() {
  return [
    '#X-Amz-Target=InspectorService.ListFindings',
    '/#X-Amz-Target=InspectorService.ListFindings',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceListFindings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceListFindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=InspectorService.ListFindings'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceListRulesPackagesKey() {
  return [
    '#X-Amz-Target=InspectorService.ListRulesPackages',
    '/#X-Amz-Target=InspectorService.ListRulesPackages',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceListRulesPackages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceListRulesPackagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.ListRulesPackages'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=InspectorService.ListTagsForResource',
    '/#X-Amz-Target=InspectorService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServicePreviewAgentsKey() {
  return [
    '#X-Amz-Target=InspectorService.PreviewAgents',
    '/#X-Amz-Target=InspectorService.PreviewAgents',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServicePreviewAgents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServicePreviewAgentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=InspectorService.PreviewAgents'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceRegisterCrossAccountAccessRoleKey() {
  return [
    '#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole',
    '/#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceRegisterCrossAccountAccessRole<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceRegisterCrossAccountAccessRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceRemoveAttributesFromFindingsKey() {
  return [
    '#X-Amz-Target=InspectorService.RemoveAttributesFromFindings',
    '/#X-Amz-Target=InspectorService.RemoveAttributesFromFindings',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceRemoveAttributesFromFindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceRemoveAttributesFromFindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.RemoveAttributesFromFindings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceSetTagsForResourceKey() {
  return [
    '#X-Amz-Target=InspectorService.SetTagsForResource',
    '/#X-Amz-Target=InspectorService.SetTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceSetTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceSetTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.SetTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceStartAssessmentRunKey() {
  return [
    '#X-Amz-Target=InspectorService.StartAssessmentRun',
    '/#X-Amz-Target=InspectorService.StartAssessmentRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceStartAssessmentRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceStartAssessmentRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.StartAssessmentRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceStopAssessmentRunKey() {
  return [
    '#X-Amz-Target=InspectorService.StopAssessmentRun',
    '/#X-Amz-Target=InspectorService.StopAssessmentRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceStopAssessmentRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceStopAssessmentRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.StopAssessmentRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceSubscribeToEventKey() {
  return [
    '#X-Amz-Target=InspectorService.SubscribeToEvent',
    '/#X-Amz-Target=InspectorService.SubscribeToEvent',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceSubscribeToEvent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceSubscribeToEventKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.SubscribeToEvent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceUnsubscribeFromEventKey() {
  return [
    '#X-Amz-Target=InspectorService.UnsubscribeFromEvent',
    '/#X-Amz-Target=InspectorService.UnsubscribeFromEvent',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceUnsubscribeFromEvent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceUnsubscribeFromEventKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.UnsubscribeFromEvent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetInspectorServiceUpdateAssessmentTargetKey() {
  return [
    '#X-Amz-Target=InspectorService.UpdateAssessmentTarget',
    '/#X-Amz-Target=InspectorService.UpdateAssessmentTarget',
    'POST',
  ] as const
}

export function usePostXAmzTargetInspectorServiceUpdateAssessmentTarget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetInspectorServiceUpdateAssessmentTargetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']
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
              (typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=InspectorService.UpdateAssessmentTarget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
