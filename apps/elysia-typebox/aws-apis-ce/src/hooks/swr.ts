import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor',
    '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitor<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription',
    '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition',
    '/#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor',
    '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitor<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription',
    '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition',
    '/#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition',
    '/#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetAnomaliesKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetAnomalies',
    '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalies',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetAnomalies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetAnomaliesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetAnomalies'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors',
    '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitors<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions',
    '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage',
    '/#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetCostAndUsage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources',
    '/#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetCostCategoriesKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetCostCategories',
    '/#X-Amz-Target=AWSInsightsIndexService.GetCostCategories',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetCostCategories<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetCostCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostCategories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetCostCategories'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetCostForecastKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetCostForecast',
    '/#X-Amz-Target=AWSInsightsIndexService.GetCostForecast',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetCostForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetCostForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetCostForecast']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetCostForecast'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetDimensionValuesKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues',
    '/#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetDimensionValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetDimensionValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetReservationCoverageKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage',
    '/#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetReservationCoverage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetReservationCoverageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation',
    '/#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetReservationUtilizationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization',
    '/#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetReservationUtilization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetReservationUtilizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation',
    '/#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverageKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage',
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation',
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization',
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails',
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceGetTagsKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetTags',
    '/#X-Amz-Target=AWSInsightsIndexService.GetTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSInsightsIndexService.GetTags'].post(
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

export function getPostXAmzTargetAWSInsightsIndexServiceGetUsageForecastKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast',
    '/#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceGetUsageForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceGetUsageForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceListCostAllocationTagsKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags',
    '/#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceListCostAllocationTags<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceListCostAllocationTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions',
    '/#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
    '/#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGeneration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource',
    '/#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback',
    '/#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration',
    '/#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGeneration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceTagResourceKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.TagResource',
    '/#X-Amz-Target=AWSInsightsIndexService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.UntagResource',
    '/#X-Amz-Target=AWSInsightsIndexService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor',
    '/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitor<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription',
    '/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus',
    '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionKey() {
  return [
    '#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition',
    '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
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
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
