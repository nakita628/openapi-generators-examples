import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetAnomaliesKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetCostAndUsageKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetCostCategoriesKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetCostForecastKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetDimensionValuesKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetReservationCoverageKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetReservationUtilizationKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverageKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetTagsKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetTags'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceGetUsageForecastKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceListCostAllocationTagsKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
  ] as const
}

export function getXAmzTargetAWSInsightsIndexServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration',
  ] as const
}

export function getXAmzTargetAWSInsightsIndexServiceTagResourceKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.TagResource'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceUntagResourceKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.UntagResource'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus'] as const
}

export function getXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionKey() {
  return ['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition'] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor',
    '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitor<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription',
    '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition',
    '/#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor',
    '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitor<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription',
    '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition',
    '/#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition',
    '/#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetAnomaliesMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetAnomalies',
    '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalies',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetAnomaliesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetAnomaliesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetAnomalies'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetAnomalies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']>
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSInsightsIndexServiceGetAnomaliesMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors',
    '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitors<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions',
    '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage',
    '/#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']>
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources',
    '/#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetCostCategoriesMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetCostCategories',
    '/#X-Amz-Target=AWSInsightsIndexService.GetCostCategories',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetCostCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetCostCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetCostCategories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetCostCategories<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']>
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetCostCategoriesMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetCostForecastMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetCostForecast',
    '/#X-Amz-Target=AWSInsightsIndexService.GetCostForecast',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetCostForecastMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetCostForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetCostForecast'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetCostForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']>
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSInsightsIndexServiceGetCostForecastMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetDimensionValuesMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues',
    '/#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetDimensionValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetDimensionValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetDimensionValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetDimensionValuesMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetReservationCoverageMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage',
    '/#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetReservationCoverageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetReservationCoverageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetReservationCoverage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetReservationCoverageMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation',
    '/#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetReservationUtilizationMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization',
    '/#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetReservationUtilizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetReservationUtilizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetReservationUtilization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetReservationUtilizationMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation',
    '/#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverageMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage',
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverageMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation',
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization',
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails',
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetTagsMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetTags',
    '/#X-Amz-Target=AWSInsightsIndexService.GetTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSInsightsIndexService.GetTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSInsightsIndexServiceGetTagsMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetUsageForecastMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast',
    '/#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetUsageForecastMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceGetUsageForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceGetUsageForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']>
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceGetUsageForecastMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceListCostAllocationTagsMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags',
    '/#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceListCostAllocationTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceListCostAllocationTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceListCostAllocationTags<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceListCostAllocationTagsMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions',
    '/#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
    '/#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGeneration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource',
    '/#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback',
    '/#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration',
    '/#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGeneration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.TagResource',
    '/#X-Amz-Target=AWSInsightsIndexService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSInsightsIndexServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.UntagResource',
    '/#X-Amz-Target=AWSInsightsIndexService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSInsightsIndexServiceUntagResourceMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor',
    '/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitor<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription',
    '/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus',
    '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusMutationOptions<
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

export function getPostXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionMutationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition',
    '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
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
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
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
                (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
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
      getPostXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionMutationOptions<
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
