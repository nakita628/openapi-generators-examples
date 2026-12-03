import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetInspectorServiceAddAttributesToFindingsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.AddAttributesToFindings',
    '/#X-Amz-Target=InspectorService.AddAttributesToFindings',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceAddAttributesToFindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceAddAttributesToFindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.AddAttributesToFindings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceAddAttributesToFindings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.AddAttributesToFindings']['post']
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
      getPostXAmzTargetInspectorServiceAddAttributesToFindingsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceCreateAssessmentTargetMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.CreateAssessmentTarget',
    '/#X-Amz-Target=InspectorService.CreateAssessmentTarget',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceCreateAssessmentTargetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceCreateAssessmentTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.CreateAssessmentTarget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceCreateAssessmentTarget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTarget']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceCreateAssessmentTargetMutationOptions<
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

export function getPostXAmzTargetInspectorServiceCreateAssessmentTemplateMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.CreateAssessmentTemplate',
    '/#X-Amz-Target=InspectorService.CreateAssessmentTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceCreateAssessmentTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceCreateAssessmentTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.CreateAssessmentTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceCreateAssessmentTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.CreateAssessmentTemplate']['post']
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
      getPostXAmzTargetInspectorServiceCreateAssessmentTemplateMutationOptions<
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

export function getPostXAmzTargetInspectorServiceCreateExclusionsPreviewMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.CreateExclusionsPreview',
    '/#X-Amz-Target=InspectorService.CreateExclusionsPreview',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceCreateExclusionsPreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceCreateExclusionsPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.CreateExclusionsPreview'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceCreateExclusionsPreview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.CreateExclusionsPreview']['post']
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
      getPostXAmzTargetInspectorServiceCreateExclusionsPreviewMutationOptions<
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

export function getPostXAmzTargetInspectorServiceCreateResourceGroupMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.CreateResourceGroup',
    '/#X-Amz-Target=InspectorService.CreateResourceGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceCreateResourceGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceCreateResourceGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.CreateResourceGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceCreateResourceGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.CreateResourceGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceCreateResourceGroupMutationOptions<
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

export function getPostXAmzTargetInspectorServiceDeleteAssessmentRunMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.DeleteAssessmentRun',
    '/#X-Amz-Target=InspectorService.DeleteAssessmentRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceDeleteAssessmentRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceDeleteAssessmentRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.DeleteAssessmentRun'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceDeleteAssessmentRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentRun']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceDeleteAssessmentRunMutationOptions<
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

export function getPostXAmzTargetInspectorServiceDeleteAssessmentTargetMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.DeleteAssessmentTarget',
    '/#X-Amz-Target=InspectorService.DeleteAssessmentTarget',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceDeleteAssessmentTargetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceDeleteAssessmentTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.DeleteAssessmentTarget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceDeleteAssessmentTarget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTarget']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceDeleteAssessmentTargetMutationOptions<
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

export function getPostXAmzTargetInspectorServiceDeleteAssessmentTemplateMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.DeleteAssessmentTemplate',
    '/#X-Amz-Target=InspectorService.DeleteAssessmentTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceDeleteAssessmentTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceDeleteAssessmentTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.DeleteAssessmentTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceDeleteAssessmentTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DeleteAssessmentTemplate']['post']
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
      getPostXAmzTargetInspectorServiceDeleteAssessmentTemplateMutationOptions<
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

export function getPostXAmzTargetInspectorServiceDescribeAssessmentRunsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeAssessmentRuns',
    '/#X-Amz-Target=InspectorService.DescribeAssessmentRuns',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceDescribeAssessmentRunsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceDescribeAssessmentRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.DescribeAssessmentRuns'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceDescribeAssessmentRuns<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentRuns']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceDescribeAssessmentRunsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceDescribeAssessmentTargetsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeAssessmentTargets',
    '/#X-Amz-Target=InspectorService.DescribeAssessmentTargets',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceDescribeAssessmentTargetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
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
          (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceDescribeAssessmentTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.DescribeAssessmentTargets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceDescribeAssessmentTargets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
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
                (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTargets']['post']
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
      getPostXAmzTargetInspectorServiceDescribeAssessmentTargetsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceDescribeAssessmentTemplatesMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeAssessmentTemplates',
    '/#X-Amz-Target=InspectorService.DescribeAssessmentTemplates',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceDescribeAssessmentTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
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
          (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceDescribeAssessmentTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.DescribeAssessmentTemplates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceDescribeAssessmentTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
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
                (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeAssessmentTemplates']['post']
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
      getPostXAmzTargetInspectorServiceDescribeAssessmentTemplatesMutationOptions<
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

export function getPostXAmzTargetInspectorServiceDescribeCrossAccountAccessRoleMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole',
    '/#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceDescribeCrossAccountAccessRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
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
          (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceDescribeCrossAccountAccessRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceDescribeCrossAccountAccessRole<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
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
                (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole']['post']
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
      getPostXAmzTargetInspectorServiceDescribeCrossAccountAccessRoleMutationOptions<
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

export function getPostXAmzTargetInspectorServiceDescribeExclusionsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeExclusions',
    '/#X-Amz-Target=InspectorService.DescribeExclusions',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceDescribeExclusionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceDescribeExclusionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.DescribeExclusions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceDescribeExclusions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeExclusions']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceDescribeExclusionsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceDescribeFindingsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeFindings',
    '/#X-Amz-Target=InspectorService.DescribeFindings',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceDescribeFindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceDescribeFindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=InspectorService.DescribeFindings'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceDescribeFindings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeFindings']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceDescribeFindingsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceDescribeResourceGroupsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeResourceGroups',
    '/#X-Amz-Target=InspectorService.DescribeResourceGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceDescribeResourceGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceDescribeResourceGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.DescribeResourceGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceDescribeResourceGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeResourceGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceDescribeResourceGroupsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceDescribeRulesPackagesMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.DescribeRulesPackages',
    '/#X-Amz-Target=InspectorService.DescribeRulesPackages',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceDescribeRulesPackagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceDescribeRulesPackagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.DescribeRulesPackages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceDescribeRulesPackages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.DescribeRulesPackages']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceDescribeRulesPackagesMutationOptions<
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

export function getPostXAmzTargetInspectorServiceGetAssessmentReportMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.GetAssessmentReport',
    '/#X-Amz-Target=InspectorService.GetAssessmentReport',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceGetAssessmentReportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceGetAssessmentReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.GetAssessmentReport'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceGetAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.GetAssessmentReport']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceGetAssessmentReportMutationOptions<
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

export function getPostXAmzTargetInspectorServiceGetExclusionsPreviewMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.GetExclusionsPreview',
    '/#X-Amz-Target=InspectorService.GetExclusionsPreview',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceGetExclusionsPreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceGetExclusionsPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.GetExclusionsPreview'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceGetExclusionsPreview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.GetExclusionsPreview']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceGetExclusionsPreviewMutationOptions<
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

export function getPostXAmzTargetInspectorServiceGetTelemetryMetadataMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.GetTelemetryMetadata',
    '/#X-Amz-Target=InspectorService.GetTelemetryMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceGetTelemetryMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceGetTelemetryMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.GetTelemetryMetadata'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceGetTelemetryMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.GetTelemetryMetadata']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceGetTelemetryMetadataMutationOptions<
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

export function getPostXAmzTargetInspectorServiceListAssessmentRunAgentsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.ListAssessmentRunAgents',
    '/#X-Amz-Target=InspectorService.ListAssessmentRunAgents',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceListAssessmentRunAgentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceListAssessmentRunAgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.ListAssessmentRunAgents'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceListAssessmentRunAgents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRunAgents']['post']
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
      getPostXAmzTargetInspectorServiceListAssessmentRunAgentsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceListAssessmentRunsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.ListAssessmentRuns',
    '/#X-Amz-Target=InspectorService.ListAssessmentRuns',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceListAssessmentRunsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceListAssessmentRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.ListAssessmentRuns'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceListAssessmentRuns<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentRuns']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceListAssessmentRunsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceListAssessmentTargetsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.ListAssessmentTargets',
    '/#X-Amz-Target=InspectorService.ListAssessmentTargets',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceListAssessmentTargetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceListAssessmentTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.ListAssessmentTargets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceListAssessmentTargets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTargets']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceListAssessmentTargetsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceListAssessmentTemplatesMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.ListAssessmentTemplates',
    '/#X-Amz-Target=InspectorService.ListAssessmentTemplates',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceListAssessmentTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceListAssessmentTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.ListAssessmentTemplates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceListAssessmentTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListAssessmentTemplates']['post']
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
      getPostXAmzTargetInspectorServiceListAssessmentTemplatesMutationOptions<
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

export function getPostXAmzTargetInspectorServiceListEventSubscriptionsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.ListEventSubscriptions',
    '/#X-Amz-Target=InspectorService.ListEventSubscriptions',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceListEventSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceListEventSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.ListEventSubscriptions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceListEventSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListEventSubscriptions']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceListEventSubscriptionsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceListExclusionsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.ListExclusions',
    '/#X-Amz-Target=InspectorService.ListExclusions',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceListExclusionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceListExclusionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=InspectorService.ListExclusions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceListExclusions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListExclusions']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceListExclusionsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceListFindingsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.ListFindings',
    '/#X-Amz-Target=InspectorService.ListFindings',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceListFindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceListFindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=InspectorService.ListFindings'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceListFindings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListFindings']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceListFindingsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceListRulesPackagesMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.ListRulesPackages',
    '/#X-Amz-Target=InspectorService.ListRulesPackages',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceListRulesPackagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceListRulesPackagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=InspectorService.ListRulesPackages'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceListRulesPackages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListRulesPackages']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceListRulesPackagesMutationOptions<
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

export function getPostXAmzTargetInspectorServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.ListTagsForResource',
    '/#X-Amz-Target=InspectorService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetInspectorServicePreviewAgentsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.PreviewAgents',
    '/#X-Amz-Target=InspectorService.PreviewAgents',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServicePreviewAgentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServicePreviewAgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=InspectorService.PreviewAgents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServicePreviewAgents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.PreviewAgents']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServicePreviewAgentsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceRegisterCrossAccountAccessRoleMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole',
    '/#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceRegisterCrossAccountAccessRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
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
          (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceRegisterCrossAccountAccessRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceRegisterCrossAccountAccessRole<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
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
                (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole']['post']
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
      getPostXAmzTargetInspectorServiceRegisterCrossAccountAccessRoleMutationOptions<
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

export function getPostXAmzTargetInspectorServiceRemoveAttributesFromFindingsMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.RemoveAttributesFromFindings',
    '/#X-Amz-Target=InspectorService.RemoveAttributesFromFindings',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceRemoveAttributesFromFindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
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
          (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceRemoveAttributesFromFindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.RemoveAttributesFromFindings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceRemoveAttributesFromFindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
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
                (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.RemoveAttributesFromFindings']['post']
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
      getPostXAmzTargetInspectorServiceRemoveAttributesFromFindingsMutationOptions<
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

export function getPostXAmzTargetInspectorServiceSetTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.SetTagsForResource',
    '/#X-Amz-Target=InspectorService.SetTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceSetTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceSetTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.SetTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceSetTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.SetTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceSetTagsForResourceMutationOptions<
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

export function getPostXAmzTargetInspectorServiceStartAssessmentRunMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.StartAssessmentRun',
    '/#X-Amz-Target=InspectorService.StartAssessmentRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceStartAssessmentRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceStartAssessmentRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.StartAssessmentRun'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceStartAssessmentRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.StartAssessmentRun']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceStartAssessmentRunMutationOptions<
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

export function getPostXAmzTargetInspectorServiceStopAssessmentRunMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.StopAssessmentRun',
    '/#X-Amz-Target=InspectorService.StopAssessmentRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceStopAssessmentRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceStopAssessmentRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=InspectorService.StopAssessmentRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceStopAssessmentRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.StopAssessmentRun']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceStopAssessmentRunMutationOptions<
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

export function getPostXAmzTargetInspectorServiceSubscribeToEventMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.SubscribeToEvent',
    '/#X-Amz-Target=InspectorService.SubscribeToEvent',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceSubscribeToEventMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceSubscribeToEventMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=InspectorService.SubscribeToEvent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceSubscribeToEvent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.SubscribeToEvent']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceSubscribeToEventMutationOptions<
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

export function getPostXAmzTargetInspectorServiceUnsubscribeFromEventMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.UnsubscribeFromEvent',
    '/#X-Amz-Target=InspectorService.UnsubscribeFromEvent',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceUnsubscribeFromEventMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceUnsubscribeFromEventMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.UnsubscribeFromEvent'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceUnsubscribeFromEvent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.UnsubscribeFromEvent']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceUnsubscribeFromEventMutationOptions<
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

export function getPostXAmzTargetInspectorServiceUpdateAssessmentTargetMutationKey() {
  return [
    '#X-Amz-Target=InspectorService.UpdateAssessmentTarget',
    '/#X-Amz-Target=InspectorService.UpdateAssessmentTarget',
    'POST',
  ] as const
}

export function getPostXAmzTargetInspectorServiceUpdateAssessmentTargetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetInspectorServiceUpdateAssessmentTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=InspectorService.UpdateAssessmentTarget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetInspectorServiceUpdateAssessmentTarget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']>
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
                (typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=InspectorService.UpdateAssessmentTarget']['post']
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
    const mutationDefaults = getPostXAmzTargetInspectorServiceUpdateAssessmentTargetMutationOptions<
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
