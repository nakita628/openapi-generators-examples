import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAmazonPersonalizeCreateBatchInferenceJobKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob'] as const
}

export function getXAmzTargetAmazonPersonalizeCreateBatchSegmentJobKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob'] as const
}

export function getXAmzTargetAmazonPersonalizeCreateCampaignKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateCampaign'] as const
}

export function getXAmzTargetAmazonPersonalizeCreateDatasetKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateDataset'] as const
}

export function getXAmzTargetAmazonPersonalizeCreateDatasetExportJobKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob'] as const
}

export function getXAmzTargetAmazonPersonalizeCreateDatasetGroupKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup'] as const
}

export function getXAmzTargetAmazonPersonalizeCreateDatasetImportJobKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateDatasetImportJob'] as const
}

export function getXAmzTargetAmazonPersonalizeCreateEventTrackerKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateEventTracker'] as const
}

export function getXAmzTargetAmazonPersonalizeCreateFilterKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateFilter'] as const
}

export function getXAmzTargetAmazonPersonalizeCreateMetricAttributionKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution'] as const
}

export function getXAmzTargetAmazonPersonalizeCreateRecommenderKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateRecommender'] as const
}

export function getXAmzTargetAmazonPersonalizeCreateSchemaKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateSchema'] as const
}

export function getXAmzTargetAmazonPersonalizeCreateSolutionKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateSolution'] as const
}

export function getXAmzTargetAmazonPersonalizeCreateSolutionVersionKey() {
  return ['#X-Amz-Target=AmazonPersonalize.CreateSolutionVersion'] as const
}

export function getXAmzTargetAmazonPersonalizeDeleteCampaignKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DeleteCampaign'] as const
}

export function getXAmzTargetAmazonPersonalizeDeleteDatasetKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DeleteDataset'] as const
}

export function getXAmzTargetAmazonPersonalizeDeleteDatasetGroupKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup'] as const
}

export function getXAmzTargetAmazonPersonalizeDeleteEventTrackerKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DeleteEventTracker'] as const
}

export function getXAmzTargetAmazonPersonalizeDeleteFilterKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DeleteFilter'] as const
}

export function getXAmzTargetAmazonPersonalizeDeleteMetricAttributionKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution'] as const
}

export function getXAmzTargetAmazonPersonalizeDeleteRecommenderKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DeleteRecommender'] as const
}

export function getXAmzTargetAmazonPersonalizeDeleteSchemaKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DeleteSchema'] as const
}

export function getXAmzTargetAmazonPersonalizeDeleteSolutionKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DeleteSolution'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeAlgorithmKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeBatchInferenceJobKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeBatchSegmentJobKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeCampaignKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeCampaign'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeDatasetKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeDataset'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeDatasetExportJobKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeDatasetGroupKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeDatasetImportJobKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeEventTrackerKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeEventTracker'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeFeatureTransformationKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeFilterKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeFilter'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeMetricAttributionKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeRecipeKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeRecipe'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeRecommenderKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeRecommender'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeSchemaKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeSchema'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeSolutionKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeSolution'] as const
}

export function getXAmzTargetAmazonPersonalizeDescribeSolutionVersionKey() {
  return ['#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion'] as const
}

export function getXAmzTargetAmazonPersonalizeGetSolutionMetricsKey() {
  return ['#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics'] as const
}

export function getXAmzTargetAmazonPersonalizeListBatchInferenceJobsKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs'] as const
}

export function getXAmzTargetAmazonPersonalizeListBatchSegmentJobsKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs'] as const
}

export function getXAmzTargetAmazonPersonalizeListCampaignsKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListCampaigns'] as const
}

export function getXAmzTargetAmazonPersonalizeListDatasetExportJobsKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs'] as const
}

export function getXAmzTargetAmazonPersonalizeListDatasetGroupsKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListDatasetGroups'] as const
}

export function getXAmzTargetAmazonPersonalizeListDatasetImportJobsKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs'] as const
}

export function getXAmzTargetAmazonPersonalizeListDatasetsKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListDatasets'] as const
}

export function getXAmzTargetAmazonPersonalizeListEventTrackersKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListEventTrackers'] as const
}

export function getXAmzTargetAmazonPersonalizeListFiltersKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListFilters'] as const
}

export function getXAmzTargetAmazonPersonalizeListMetricAttributionMetricsKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics'] as const
}

export function getXAmzTargetAmazonPersonalizeListMetricAttributionsKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListMetricAttributions'] as const
}

export function getXAmzTargetAmazonPersonalizeListRecipesKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListRecipes'] as const
}

export function getXAmzTargetAmazonPersonalizeListRecommendersKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListRecommenders'] as const
}

export function getXAmzTargetAmazonPersonalizeListSchemasKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListSchemas'] as const
}

export function getXAmzTargetAmazonPersonalizeListSolutionVersionsKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListSolutionVersions'] as const
}

export function getXAmzTargetAmazonPersonalizeListSolutionsKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListSolutions'] as const
}

export function getXAmzTargetAmazonPersonalizeListTagsForResourceKey() {
  return ['#X-Amz-Target=AmazonPersonalize.ListTagsForResource'] as const
}

export function getXAmzTargetAmazonPersonalizeStartRecommenderKey() {
  return ['#X-Amz-Target=AmazonPersonalize.StartRecommender'] as const
}

export function getXAmzTargetAmazonPersonalizeStopRecommenderKey() {
  return ['#X-Amz-Target=AmazonPersonalize.StopRecommender'] as const
}

export function getXAmzTargetAmazonPersonalizeStopSolutionVersionCreationKey() {
  return ['#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation'] as const
}

export function getXAmzTargetAmazonPersonalizeTagResourceKey() {
  return ['#X-Amz-Target=AmazonPersonalize.TagResource'] as const
}

export function getXAmzTargetAmazonPersonalizeUntagResourceKey() {
  return ['#X-Amz-Target=AmazonPersonalize.UntagResource'] as const
}

export function getXAmzTargetAmazonPersonalizeUpdateCampaignKey() {
  return ['#X-Amz-Target=AmazonPersonalize.UpdateCampaign'] as const
}

export function getXAmzTargetAmazonPersonalizeUpdateMetricAttributionKey() {
  return ['#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution'] as const
}

export function getXAmzTargetAmazonPersonalizeUpdateRecommenderKey() {
  return ['#X-Amz-Target=AmazonPersonalize.UpdateRecommender'] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateBatchInferenceJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob',
    '/#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateBatchInferenceJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateBatchInferenceJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateBatchInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob']['post']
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
      getPostXAmzTargetAmazonPersonalizeCreateBatchInferenceJobMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeCreateBatchSegmentJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob',
    '/#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateBatchSegmentJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateBatchSegmentJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateBatchSegmentJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeCreateBatchSegmentJobMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeCreateCampaignMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateCampaign',
    '/#X-Amz-Target=AmazonPersonalize.CreateCampaign',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateCampaignMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateCampaign']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateCampaign']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateCampaign']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateCampaign']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateCampaignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.CreateCampaign'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateCampaign<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateCampaign']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateCampaign']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateCampaign']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateCampaign']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeCreateCampaignMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeCreateDatasetMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateDataset',
    '/#X-Amz-Target=AmazonPersonalize.CreateDataset',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDataset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDataset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDataset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDataset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.CreateDataset'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDataset']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDataset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDataset']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeCreateDatasetMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeCreateDatasetExportJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob',
    '/#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateDatasetExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateDatasetExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateDatasetExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob']['post']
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
      getPostXAmzTargetAmazonPersonalizeCreateDatasetExportJobMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeCreateDatasetGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup',
    '/#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateDatasetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateDatasetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateDatasetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeCreateDatasetGroupMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeCreateDatasetImportJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateDatasetImportJob',
    '/#X-Amz-Target=AmazonPersonalize.CreateDatasetImportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateDatasetImportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetImportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetImportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetImportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateDatasetImportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.CreateDatasetImportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateDatasetImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetImportJob']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetImportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateDatasetImportJob']['post']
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
      getPostXAmzTargetAmazonPersonalizeCreateDatasetImportJobMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeCreateEventTrackerMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateEventTracker',
    '/#X-Amz-Target=AmazonPersonalize.CreateEventTracker',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateEventTrackerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateEventTracker']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateEventTracker']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateEventTracker']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateEventTracker']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateEventTrackerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.CreateEventTracker'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateEventTracker<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateEventTracker']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateEventTracker']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateEventTracker']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateEventTracker']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeCreateEventTrackerMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeCreateFilterMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateFilter',
    '/#X-Amz-Target=AmazonPersonalize.CreateFilter',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateFilter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateFilter']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.CreateFilter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateFilter']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateFilter']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateFilter']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeCreateFilterMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeCreateMetricAttributionMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution',
    '/#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateMetricAttributionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateMetricAttributionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateMetricAttribution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution']['post']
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
      getPostXAmzTargetAmazonPersonalizeCreateMetricAttributionMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeCreateRecommenderMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateRecommender',
    '/#X-Amz-Target=AmazonPersonalize.CreateRecommender',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateRecommenderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateRecommender']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateRecommender']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateRecommender']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateRecommender']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateRecommenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.CreateRecommender'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateRecommender<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateRecommender']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateRecommender']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateRecommender']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateRecommender']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeCreateRecommenderMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeCreateSchemaMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateSchema',
    '/#X-Amz-Target=AmazonPersonalize.CreateSchema',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateSchemaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSchema']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSchema']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSchema']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSchema']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.CreateSchema'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateSchema<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSchema']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSchema']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSchema']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSchema']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeCreateSchemaMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeCreateSolutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateSolution',
    '/#X-Amz-Target=AmazonPersonalize.CreateSolution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateSolutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateSolutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.CreateSolution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateSolution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolution']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolution']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeCreateSolutionMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeCreateSolutionVersionMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.CreateSolutionVersion',
    '/#X-Amz-Target=AmazonPersonalize.CreateSolutionVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeCreateSolutionVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolutionVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolutionVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolutionVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolutionVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeCreateSolutionVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.CreateSolutionVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeCreateSolutionVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolutionVersion']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolutionVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolutionVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.CreateSolutionVersion']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeCreateSolutionVersionMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDeleteCampaignMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DeleteCampaign',
    '/#X-Amz-Target=AmazonPersonalize.DeleteCampaign',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDeleteCampaignMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteCampaign']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteCampaign']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteCampaign']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteCampaign']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDeleteCampaignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.DeleteCampaign'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDeleteCampaign<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteCampaign']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteCampaign']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteCampaign']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteCampaign']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDeleteCampaignMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDeleteDatasetMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DeleteDataset',
    '/#X-Amz-Target=AmazonPersonalize.DeleteDataset',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDeleteDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDataset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDataset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDataset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDataset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDeleteDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.DeleteDataset'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDeleteDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDataset']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDataset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDataset']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDeleteDatasetMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDeleteDatasetGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup',
    '/#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDeleteDatasetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDeleteDatasetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDeleteDatasetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDeleteDatasetGroupMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDeleteEventTrackerMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DeleteEventTracker',
    '/#X-Amz-Target=AmazonPersonalize.DeleteEventTracker',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDeleteEventTrackerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteEventTracker']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteEventTracker']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteEventTracker']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteEventTracker']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDeleteEventTrackerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DeleteEventTracker'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDeleteEventTracker<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteEventTracker']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteEventTracker']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteEventTracker']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteEventTracker']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDeleteEventTrackerMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDeleteFilterMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DeleteFilter',
    '/#X-Amz-Target=AmazonPersonalize.DeleteFilter',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDeleteFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteFilter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteFilter']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDeleteFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.DeleteFilter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDeleteFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteFilter']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteFilter']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteFilter']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDeleteFilterMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDeleteMetricAttributionMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution',
    '/#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDeleteMetricAttributionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDeleteMetricAttributionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDeleteMetricAttribution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution']['post']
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
      getPostXAmzTargetAmazonPersonalizeDeleteMetricAttributionMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDeleteRecommenderMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DeleteRecommender',
    '/#X-Amz-Target=AmazonPersonalize.DeleteRecommender',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDeleteRecommenderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteRecommender']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteRecommender']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteRecommender']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteRecommender']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDeleteRecommenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DeleteRecommender'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDeleteRecommender<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteRecommender']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteRecommender']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteRecommender']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteRecommender']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDeleteRecommenderMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDeleteSchemaMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DeleteSchema',
    '/#X-Amz-Target=AmazonPersonalize.DeleteSchema',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDeleteSchemaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSchema']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSchema']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSchema']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSchema']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDeleteSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.DeleteSchema'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDeleteSchema<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSchema']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSchema']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSchema']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSchema']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDeleteSchemaMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDeleteSolutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DeleteSolution',
    '/#X-Amz-Target=AmazonPersonalize.DeleteSolution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDeleteSolutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSolution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSolution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSolution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSolution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDeleteSolutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.DeleteSolution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDeleteSolution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSolution']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSolution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSolution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DeleteSolution']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDeleteSolutionMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeAlgorithmMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm',
    '/#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeAlgorithmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeAlgorithmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeAlgorithm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDescribeAlgorithmMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeBatchInferenceJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob',
    '/#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeBatchInferenceJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob']['post']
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
          (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeBatchInferenceJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeBatchInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob']['post']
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob']['post']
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
      getPostXAmzTargetAmazonPersonalizeDescribeBatchInferenceJobMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeBatchSegmentJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob',
    '/#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeBatchSegmentJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeBatchSegmentJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeBatchSegmentJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob']['post']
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
      getPostXAmzTargetAmazonPersonalizeDescribeBatchSegmentJobMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeCampaignMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeCampaign',
    '/#X-Amz-Target=AmazonPersonalize.DescribeCampaign',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeCampaignMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeCampaign']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeCampaign']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeCampaign']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeCampaign']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeCampaignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.DescribeCampaign'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeCampaign<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeCampaign']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeCampaign']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeCampaign']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeCampaign']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDescribeCampaignMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeDatasetMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeDataset',
    '/#X-Amz-Target=AmazonPersonalize.DescribeDataset',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDataset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDataset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDataset']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDataset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.DescribeDataset'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDataset']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDataset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDataset']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDescribeDatasetMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeDatasetExportJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob',
    '/#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeDatasetExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob']['post']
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
          (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeDatasetExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeDatasetExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob']['post']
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob']['post']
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
      getPostXAmzTargetAmazonPersonalizeDescribeDatasetExportJobMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeDatasetGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup',
    '/#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeDatasetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeDatasetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeDatasetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDescribeDatasetGroupMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeDatasetImportJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob',
    '/#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeDatasetImportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob']['post']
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
          (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeDatasetImportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeDatasetImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob']['post']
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob']['post']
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
      getPostXAmzTargetAmazonPersonalizeDescribeDatasetImportJobMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeEventTrackerMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeEventTracker',
    '/#X-Amz-Target=AmazonPersonalize.DescribeEventTracker',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeEventTrackerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeEventTracker']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeEventTracker']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeEventTracker']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeEventTracker']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeEventTrackerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DescribeEventTracker'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeEventTracker<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeEventTracker']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeEventTracker']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeEventTracker']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeEventTracker']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDescribeEventTrackerMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeFeatureTransformationMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation',
    '/#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeFeatureTransformationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation']['post']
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
          (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeFeatureTransformationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeFeatureTransformation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation']['post']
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation']['post']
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
      getPostXAmzTargetAmazonPersonalizeDescribeFeatureTransformationMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeFilterMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeFilter',
    '/#X-Amz-Target=AmazonPersonalize.DescribeFilter',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFilter']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.DescribeFilter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFilter']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFilter']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeFilter']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDescribeFilterMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeMetricAttributionMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution',
    '/#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeMetricAttributionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution']['post']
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
          (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeMetricAttributionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeMetricAttribution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution']['post']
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution']['post']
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
      getPostXAmzTargetAmazonPersonalizeDescribeMetricAttributionMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeRecipeMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeRecipe',
    '/#X-Amz-Target=AmazonPersonalize.DescribeRecipe',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeRecipeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecipe']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecipe']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecipe']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecipe']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeRecipeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.DescribeRecipe'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeRecipe<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecipe']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecipe']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecipe']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecipe']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDescribeRecipeMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeRecommenderMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeRecommender',
    '/#X-Amz-Target=AmazonPersonalize.DescribeRecommender',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeRecommenderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecommender']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecommender']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecommender']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecommender']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeRecommenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DescribeRecommender'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeRecommender<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecommender']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecommender']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecommender']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeRecommender']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDescribeRecommenderMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeSchemaMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeSchema',
    '/#X-Amz-Target=AmazonPersonalize.DescribeSchema',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeSchemaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSchema']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSchema']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSchema']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSchema']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.DescribeSchema'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeSchema<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSchema']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSchema']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSchema']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSchema']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDescribeSchemaMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeSolutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeSolution',
    '/#X-Amz-Target=AmazonPersonalize.DescribeSolution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeSolutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeSolutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.DescribeSolution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeSolution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolution']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolution']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeDescribeSolutionMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeDescribeSolutionVersionMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion',
    '/#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeDescribeSolutionVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeDescribeSolutionVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeDescribeSolutionVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion']['post']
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
      getPostXAmzTargetAmazonPersonalizeDescribeSolutionVersionMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeGetSolutionMetricsMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics',
    '/#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeGetSolutionMetricsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeGetSolutionMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeGetSolutionMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeGetSolutionMetricsMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListBatchInferenceJobsMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs',
    '/#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListBatchInferenceJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListBatchInferenceJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListBatchInferenceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs']['post']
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
      getPostXAmzTargetAmazonPersonalizeListBatchInferenceJobsMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListBatchSegmentJobsMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs',
    '/#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListBatchSegmentJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListBatchSegmentJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListBatchSegmentJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListBatchSegmentJobsMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListCampaignsMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListCampaigns',
    '/#X-Amz-Target=AmazonPersonalize.ListCampaigns',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListCampaignsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListCampaigns']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListCampaigns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListCampaigns']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListCampaigns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.ListCampaigns'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListCampaigns<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListCampaigns']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListCampaigns']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListCampaigns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListCampaigns']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListCampaignsMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListDatasetExportJobsMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs',
    '/#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListDatasetExportJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListDatasetExportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListDatasetExportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListDatasetExportJobsMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListDatasetGroupsMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListDatasetGroups',
    '/#X-Amz-Target=AmazonPersonalize.ListDatasetGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListDatasetGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListDatasetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.ListDatasetGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListDatasetGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetGroups']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListDatasetGroupsMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListDatasetImportJobsMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs',
    '/#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListDatasetImportJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListDatasetImportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListDatasetImportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListDatasetImportJobsMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListDatasetsMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListDatasets',
    '/#X-Amz-Target=AmazonPersonalize.ListDatasets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListDatasetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasets']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListDatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.ListDatasets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListDatasets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasets']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListDatasets']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListDatasetsMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListEventTrackersMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListEventTrackers',
    '/#X-Amz-Target=AmazonPersonalize.ListEventTrackers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListEventTrackersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListEventTrackers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListEventTrackers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListEventTrackers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListEventTrackers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListEventTrackersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.ListEventTrackers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListEventTrackers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListEventTrackers']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.ListEventTrackers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListEventTrackers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListEventTrackers']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListEventTrackersMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListFiltersMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListFilters',
    '/#X-Amz-Target=AmazonPersonalize.ListFilters',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListFiltersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListFilters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListFilters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListFilters']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListFilters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.ListFilters'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListFilters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListFilters']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListFilters']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListFilters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListFilters']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListFiltersMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListMetricAttributionMetricsMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics',
    '/#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListMetricAttributionMetricsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics']['post']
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
          (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListMetricAttributionMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListMetricAttributionMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics']['post']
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics']['post']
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
      getPostXAmzTargetAmazonPersonalizeListMetricAttributionMetricsMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListMetricAttributionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListMetricAttributions',
    '/#X-Amz-Target=AmazonPersonalize.ListMetricAttributions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListMetricAttributionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListMetricAttributionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.ListMetricAttributions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListMetricAttributions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributions']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListMetricAttributions']['post']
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
      getPostXAmzTargetAmazonPersonalizeListMetricAttributionsMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListRecipesMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListRecipes',
    '/#X-Amz-Target=AmazonPersonalize.ListRecipes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListRecipesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecipes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecipes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecipes']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecipes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListRecipesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.ListRecipes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListRecipes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecipes']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecipes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecipes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecipes']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListRecipesMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListRecommendersMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListRecommenders',
    '/#X-Amz-Target=AmazonPersonalize.ListRecommenders',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListRecommendersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecommenders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecommenders']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecommenders']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecommenders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListRecommendersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.ListRecommenders'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListRecommenders<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecommenders']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecommenders']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecommenders']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListRecommenders']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListRecommendersMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListSchemasMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListSchemas',
    '/#X-Amz-Target=AmazonPersonalize.ListSchemas',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListSchemasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSchemas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSchemas']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSchemas']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSchemas']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListSchemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.ListSchemas'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSchemas']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSchemas']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListSchemas']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListSchemas']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListSchemasMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListSolutionVersionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListSolutionVersions',
    '/#X-Amz-Target=AmazonPersonalize.ListSolutionVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListSolutionVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutionVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutionVersions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutionVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutionVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListSolutionVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.ListSolutionVersions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListSolutionVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutionVersions']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutionVersions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutionVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutionVersions']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListSolutionVersionsMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListSolutionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListSolutions',
    '/#X-Amz-Target=AmazonPersonalize.ListSolutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListSolutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListSolutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.ListSolutions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListSolutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutions']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListSolutions']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListSolutionsMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.ListTagsForResource',
    '/#X-Amz-Target=AmazonPersonalize.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeStartRecommenderMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.StartRecommender',
    '/#X-Amz-Target=AmazonPersonalize.StartRecommender',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeStartRecommenderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.StartRecommender']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.StartRecommender']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.StartRecommender']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.StartRecommender']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeStartRecommenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.StartRecommender'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeStartRecommender<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.StartRecommender']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.StartRecommender']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.StartRecommender']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.StartRecommender']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeStartRecommenderMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeStopRecommenderMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.StopRecommender',
    '/#X-Amz-Target=AmazonPersonalize.StopRecommender',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeStopRecommenderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.StopRecommender']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.StopRecommender']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.StopRecommender']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.StopRecommender']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeStopRecommenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.StopRecommender'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeStopRecommender<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.StopRecommender']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.StopRecommender']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.StopRecommender']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.StopRecommender']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeStopRecommenderMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeStopSolutionVersionCreationMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation',
    '/#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeStopSolutionVersionCreationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation']['post']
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
          (typeof client)['#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeStopSolutionVersionCreationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeStopSolutionVersionCreation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation']['post']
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation']['post']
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
      getPostXAmzTargetAmazonPersonalizeStopSolutionVersionCreationMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.TagResource',
    '/#X-Amz-Target=AmazonPersonalize.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeTagResourceMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.UntagResource',
    '/#X-Amz-Target=AmazonPersonalize.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeUntagResourceMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeUpdateCampaignMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.UpdateCampaign',
    '/#X-Amz-Target=AmazonPersonalize.UpdateCampaign',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeUpdateCampaignMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateCampaign']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateCampaign']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateCampaign']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateCampaign']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeUpdateCampaignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonPersonalize.UpdateCampaign'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeUpdateCampaign<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateCampaign']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateCampaign']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateCampaign']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateCampaign']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeUpdateCampaignMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeUpdateMetricAttributionMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution',
    '/#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeUpdateMetricAttributionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeUpdateMetricAttributionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeUpdateMetricAttribution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution']['post']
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
      getPostXAmzTargetAmazonPersonalizeUpdateMetricAttributionMutationOptions<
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

export function getPostXAmzTargetAmazonPersonalizeUpdateRecommenderMutationKey() {
  return [
    '#X-Amz-Target=AmazonPersonalize.UpdateRecommender',
    '/#X-Amz-Target=AmazonPersonalize.UpdateRecommender',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonPersonalizeUpdateRecommenderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateRecommender']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateRecommender']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateRecommender']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateRecommender']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonPersonalizeUpdateRecommenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonPersonalize.UpdateRecommender'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonPersonalizeUpdateRecommender<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateRecommender']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateRecommender']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateRecommender']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonPersonalize.UpdateRecommender']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonPersonalizeUpdateRecommenderMutationOptions<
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
