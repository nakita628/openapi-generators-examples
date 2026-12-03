import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAmazonForecastCreateAutoPredictorKey() {
  return ['#X-Amz-Target=AmazonForecast.CreateAutoPredictor'] as const
}

export function getXAmzTargetAmazonForecastCreateDatasetKey() {
  return ['#X-Amz-Target=AmazonForecast.CreateDataset'] as const
}

export function getXAmzTargetAmazonForecastCreateDatasetGroupKey() {
  return ['#X-Amz-Target=AmazonForecast.CreateDatasetGroup'] as const
}

export function getXAmzTargetAmazonForecastCreateDatasetImportJobKey() {
  return ['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob'] as const
}

export function getXAmzTargetAmazonForecastCreateExplainabilityKey() {
  return ['#X-Amz-Target=AmazonForecast.CreateExplainability'] as const
}

export function getXAmzTargetAmazonForecastCreateExplainabilityExportKey() {
  return ['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport'] as const
}

export function getXAmzTargetAmazonForecastCreateForecastKey() {
  return ['#X-Amz-Target=AmazonForecast.CreateForecast'] as const
}

export function getXAmzTargetAmazonForecastCreateForecastExportJobKey() {
  return ['#X-Amz-Target=AmazonForecast.CreateForecastExportJob'] as const
}

export function getXAmzTargetAmazonForecastCreateMonitorKey() {
  return ['#X-Amz-Target=AmazonForecast.CreateMonitor'] as const
}

export function getXAmzTargetAmazonForecastCreatePredictorKey() {
  return ['#X-Amz-Target=AmazonForecast.CreatePredictor'] as const
}

export function getXAmzTargetAmazonForecastCreatePredictorBacktestExportJobKey() {
  return ['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob'] as const
}

export function getXAmzTargetAmazonForecastCreateWhatIfAnalysisKey() {
  return ['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis'] as const
}

export function getXAmzTargetAmazonForecastCreateWhatIfForecastKey() {
  return ['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast'] as const
}

export function getXAmzTargetAmazonForecastCreateWhatIfForecastExportKey() {
  return ['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport'] as const
}

export function getXAmzTargetAmazonForecastDeleteDatasetKey() {
  return ['#X-Amz-Target=AmazonForecast.DeleteDataset'] as const
}

export function getXAmzTargetAmazonForecastDeleteDatasetGroupKey() {
  return ['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup'] as const
}

export function getXAmzTargetAmazonForecastDeleteDatasetImportJobKey() {
  return ['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob'] as const
}

export function getXAmzTargetAmazonForecastDeleteExplainabilityKey() {
  return ['#X-Amz-Target=AmazonForecast.DeleteExplainability'] as const
}

export function getXAmzTargetAmazonForecastDeleteExplainabilityExportKey() {
  return ['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport'] as const
}

export function getXAmzTargetAmazonForecastDeleteForecastKey() {
  return ['#X-Amz-Target=AmazonForecast.DeleteForecast'] as const
}

export function getXAmzTargetAmazonForecastDeleteForecastExportJobKey() {
  return ['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob'] as const
}

export function getXAmzTargetAmazonForecastDeleteMonitorKey() {
  return ['#X-Amz-Target=AmazonForecast.DeleteMonitor'] as const
}

export function getXAmzTargetAmazonForecastDeletePredictorKey() {
  return ['#X-Amz-Target=AmazonForecast.DeletePredictor'] as const
}

export function getXAmzTargetAmazonForecastDeletePredictorBacktestExportJobKey() {
  return ['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob'] as const
}

export function getXAmzTargetAmazonForecastDeleteResourceTreeKey() {
  return ['#X-Amz-Target=AmazonForecast.DeleteResourceTree'] as const
}

export function getXAmzTargetAmazonForecastDeleteWhatIfAnalysisKey() {
  return ['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis'] as const
}

export function getXAmzTargetAmazonForecastDeleteWhatIfForecastKey() {
  return ['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast'] as const
}

export function getXAmzTargetAmazonForecastDeleteWhatIfForecastExportKey() {
  return ['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport'] as const
}

export function getXAmzTargetAmazonForecastDescribeAutoPredictorKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor'] as const
}

export function getXAmzTargetAmazonForecastDescribeDatasetKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribeDataset'] as const
}

export function getXAmzTargetAmazonForecastDescribeDatasetGroupKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup'] as const
}

export function getXAmzTargetAmazonForecastDescribeDatasetImportJobKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob'] as const
}

export function getXAmzTargetAmazonForecastDescribeExplainabilityKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribeExplainability'] as const
}

export function getXAmzTargetAmazonForecastDescribeExplainabilityExportKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport'] as const
}

export function getXAmzTargetAmazonForecastDescribeForecastKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribeForecast'] as const
}

export function getXAmzTargetAmazonForecastDescribeForecastExportJobKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob'] as const
}

export function getXAmzTargetAmazonForecastDescribeMonitorKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribeMonitor'] as const
}

export function getXAmzTargetAmazonForecastDescribePredictorKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribePredictor'] as const
}

export function getXAmzTargetAmazonForecastDescribePredictorBacktestExportJobKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob'] as const
}

export function getXAmzTargetAmazonForecastDescribeWhatIfAnalysisKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis'] as const
}

export function getXAmzTargetAmazonForecastDescribeWhatIfForecastKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast'] as const
}

export function getXAmzTargetAmazonForecastDescribeWhatIfForecastExportKey() {
  return ['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport'] as const
}

export function getXAmzTargetAmazonForecastGetAccuracyMetricsKey() {
  return ['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics'] as const
}

export function getXAmzTargetAmazonForecastListDatasetGroupsKey() {
  return ['#X-Amz-Target=AmazonForecast.ListDatasetGroups'] as const
}

export function getXAmzTargetAmazonForecastListDatasetImportJobsKey() {
  return ['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs'] as const
}

export function getXAmzTargetAmazonForecastListDatasetsKey() {
  return ['#X-Amz-Target=AmazonForecast.ListDatasets'] as const
}

export function getXAmzTargetAmazonForecastListExplainabilitiesKey() {
  return ['#X-Amz-Target=AmazonForecast.ListExplainabilities'] as const
}

export function getXAmzTargetAmazonForecastListExplainabilityExportsKey() {
  return ['#X-Amz-Target=AmazonForecast.ListExplainabilityExports'] as const
}

export function getXAmzTargetAmazonForecastListForecastExportJobsKey() {
  return ['#X-Amz-Target=AmazonForecast.ListForecastExportJobs'] as const
}

export function getXAmzTargetAmazonForecastListForecastsKey() {
  return ['#X-Amz-Target=AmazonForecast.ListForecasts'] as const
}

export function getXAmzTargetAmazonForecastListMonitorEvaluationsKey() {
  return ['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations'] as const
}

export function getXAmzTargetAmazonForecastListMonitorsKey() {
  return ['#X-Amz-Target=AmazonForecast.ListMonitors'] as const
}

export function getXAmzTargetAmazonForecastListPredictorBacktestExportJobsKey() {
  return ['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs'] as const
}

export function getXAmzTargetAmazonForecastListPredictorsKey() {
  return ['#X-Amz-Target=AmazonForecast.ListPredictors'] as const
}

export function getXAmzTargetAmazonForecastListTagsForResourceKey() {
  return ['#X-Amz-Target=AmazonForecast.ListTagsForResource'] as const
}

export function getXAmzTargetAmazonForecastListWhatIfAnalysesKey() {
  return ['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses'] as const
}

export function getXAmzTargetAmazonForecastListWhatIfForecastExportsKey() {
  return ['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports'] as const
}

export function getXAmzTargetAmazonForecastListWhatIfForecastsKey() {
  return ['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts'] as const
}

export function getXAmzTargetAmazonForecastResumeResourceKey() {
  return ['#X-Amz-Target=AmazonForecast.ResumeResource'] as const
}

export function getXAmzTargetAmazonForecastStopResourceKey() {
  return ['#X-Amz-Target=AmazonForecast.StopResource'] as const
}

export function getXAmzTargetAmazonForecastTagResourceKey() {
  return ['#X-Amz-Target=AmazonForecast.TagResource'] as const
}

export function getXAmzTargetAmazonForecastUntagResourceKey() {
  return ['#X-Amz-Target=AmazonForecast.UntagResource'] as const
}

export function getXAmzTargetAmazonForecastUpdateDatasetGroupKey() {
  return ['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup'] as const
}

export function getPostXAmzTargetAmazonForecastCreateAutoPredictorMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateAutoPredictor',
    '/#X-Amz-Target=AmazonForecast.CreateAutoPredictor',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreateAutoPredictorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreateAutoPredictorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.CreateAutoPredictor'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreateAutoPredictor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastCreateAutoPredictorMutationOptions<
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

export function getPostXAmzTargetAmazonForecastCreateDatasetMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateDataset',
    '/#X-Amz-Target=AmazonForecast.CreateDataset',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreateDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreateDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.CreateDataset'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreateDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastCreateDatasetMutationOptions<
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

export function getPostXAmzTargetAmazonForecastCreateDatasetGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateDatasetGroup',
    '/#X-Amz-Target=AmazonForecast.CreateDatasetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreateDatasetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreateDatasetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.CreateDatasetGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreateDatasetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastCreateDatasetGroupMutationOptions<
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

export function getPostXAmzTargetAmazonForecastCreateDatasetImportJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateDatasetImportJob',
    '/#X-Amz-Target=AmazonForecast.CreateDatasetImportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreateDatasetImportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreateDatasetImportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.CreateDatasetImportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreateDatasetImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastCreateDatasetImportJobMutationOptions<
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

export function getPostXAmzTargetAmazonForecastCreateExplainabilityMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateExplainability',
    '/#X-Amz-Target=AmazonForecast.CreateExplainability',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreateExplainabilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreateExplainabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.CreateExplainability'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreateExplainability<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastCreateExplainabilityMutationOptions<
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

export function getPostXAmzTargetAmazonForecastCreateExplainabilityExportMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateExplainabilityExport',
    '/#X-Amz-Target=AmazonForecast.CreateExplainabilityExport',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreateExplainabilityExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreateExplainabilityExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.CreateExplainabilityExport'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreateExplainabilityExport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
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
      getPostXAmzTargetAmazonForecastCreateExplainabilityExportMutationOptions<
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

export function getPostXAmzTargetAmazonForecastCreateForecastMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateForecast',
    '/#X-Amz-Target=AmazonForecast.CreateForecast',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreateForecastMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreateForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.CreateForecast'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreateForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastCreateForecastMutationOptions<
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

export function getPostXAmzTargetAmazonForecastCreateForecastExportJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateForecastExportJob',
    '/#X-Amz-Target=AmazonForecast.CreateForecastExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreateForecastExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreateForecastExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.CreateForecastExportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreateForecastExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastCreateForecastExportJobMutationOptions<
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

export function getPostXAmzTargetAmazonForecastCreateMonitorMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateMonitor',
    '/#X-Amz-Target=AmazonForecast.CreateMonitor',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreateMonitorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreateMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.CreateMonitor'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreateMonitor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastCreateMonitorMutationOptions<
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

export function getPostXAmzTargetAmazonForecastCreatePredictorMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreatePredictor',
    '/#X-Amz-Target=AmazonForecast.CreatePredictor',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreatePredictorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreatePredictorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.CreatePredictor'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreatePredictor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastCreatePredictorMutationOptions<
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

export function getPostXAmzTargetAmazonForecastCreatePredictorBacktestExportJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob',
    '/#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreatePredictorBacktestExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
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
          (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreatePredictorBacktestExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreatePredictorBacktestExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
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
                (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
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
      getPostXAmzTargetAmazonForecastCreatePredictorBacktestExportJobMutationOptions<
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

export function getPostXAmzTargetAmazonForecastCreateWhatIfAnalysisMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis',
    '/#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreateWhatIfAnalysisMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreateWhatIfAnalysisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreateWhatIfAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastCreateWhatIfAnalysisMutationOptions<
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

export function getPostXAmzTargetAmazonForecastCreateWhatIfForecastMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateWhatIfForecast',
    '/#X-Amz-Target=AmazonForecast.CreateWhatIfForecast',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreateWhatIfForecastMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreateWhatIfForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.CreateWhatIfForecast'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreateWhatIfForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastCreateWhatIfForecastMutationOptions<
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

export function getPostXAmzTargetAmazonForecastCreateWhatIfForecastExportMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport',
    '/#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastCreateWhatIfForecastExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastCreateWhatIfForecastExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastCreateWhatIfForecastExport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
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
      getPostXAmzTargetAmazonForecastCreateWhatIfForecastExportMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeleteDatasetMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteDataset',
    '/#X-Amz-Target=AmazonForecast.DeleteDataset',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeleteDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeleteDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.DeleteDataset'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeleteDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDeleteDatasetMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeleteDatasetGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteDatasetGroup',
    '/#X-Amz-Target=AmazonForecast.DeleteDatasetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeleteDatasetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeleteDatasetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeleteDatasetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDeleteDatasetGroupMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeleteDatasetImportJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob',
    '/#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeleteDatasetImportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeleteDatasetImportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeleteDatasetImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDeleteDatasetImportJobMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeleteExplainabilityMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteExplainability',
    '/#X-Amz-Target=AmazonForecast.DeleteExplainability',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeleteExplainabilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeleteExplainabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DeleteExplainability'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeleteExplainability<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDeleteExplainabilityMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeleteExplainabilityExportMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport',
    '/#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeleteExplainabilityExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeleteExplainabilityExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeleteExplainabilityExport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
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
      getPostXAmzTargetAmazonForecastDeleteExplainabilityExportMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeleteForecastMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteForecast',
    '/#X-Amz-Target=AmazonForecast.DeleteForecast',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeleteForecastMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeleteForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.DeleteForecast'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeleteForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDeleteForecastMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeleteForecastExportJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteForecastExportJob',
    '/#X-Amz-Target=AmazonForecast.DeleteForecastExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeleteForecastExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeleteForecastExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DeleteForecastExportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeleteForecastExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDeleteForecastExportJobMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeleteMonitorMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteMonitor',
    '/#X-Amz-Target=AmazonForecast.DeleteMonitor',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeleteMonitorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeleteMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.DeleteMonitor'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeleteMonitor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDeleteMonitorMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeletePredictorMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeletePredictor',
    '/#X-Amz-Target=AmazonForecast.DeletePredictor',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeletePredictorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeletePredictorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.DeletePredictor'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeletePredictor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDeletePredictorMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeletePredictorBacktestExportJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob',
    '/#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeletePredictorBacktestExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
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
          (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeletePredictorBacktestExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeletePredictorBacktestExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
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
      getPostXAmzTargetAmazonForecastDeletePredictorBacktestExportJobMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeleteResourceTreeMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteResourceTree',
    '/#X-Amz-Target=AmazonForecast.DeleteResourceTree',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeleteResourceTreeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeleteResourceTreeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.DeleteResourceTree'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeleteResourceTree<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDeleteResourceTreeMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeleteWhatIfAnalysisMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis',
    '/#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeleteWhatIfAnalysisMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeleteWhatIfAnalysisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeleteWhatIfAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDeleteWhatIfAnalysisMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeleteWhatIfForecastMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast',
    '/#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeleteWhatIfForecastMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeleteWhatIfForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeleteWhatIfForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDeleteWhatIfForecastMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDeleteWhatIfForecastExportMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport',
    '/#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDeleteWhatIfForecastExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDeleteWhatIfForecastExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDeleteWhatIfForecastExport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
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
      getPostXAmzTargetAmazonForecastDeleteWhatIfForecastExportMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribeAutoPredictorMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeAutoPredictor',
    '/#X-Amz-Target=AmazonForecast.DescribeAutoPredictor',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribeAutoPredictorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribeAutoPredictorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DescribeAutoPredictor'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribeAutoPredictor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDescribeAutoPredictorMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribeDatasetMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeDataset',
    '/#X-Amz-Target=AmazonForecast.DescribeDataset',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribeDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribeDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.DescribeDataset'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribeDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDescribeDatasetMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribeDatasetGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeDatasetGroup',
    '/#X-Amz-Target=AmazonForecast.DescribeDatasetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribeDatasetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribeDatasetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DescribeDatasetGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribeDatasetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDescribeDatasetGroupMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribeDatasetImportJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob',
    '/#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribeDatasetImportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribeDatasetImportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribeDatasetImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDescribeDatasetImportJobMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribeExplainabilityMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeExplainability',
    '/#X-Amz-Target=AmazonForecast.DescribeExplainability',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribeExplainabilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribeExplainabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DescribeExplainability'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribeExplainability<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDescribeExplainabilityMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribeExplainabilityExportMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport',
    '/#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribeExplainabilityExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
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
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribeExplainabilityExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribeExplainabilityExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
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
      getPostXAmzTargetAmazonForecastDescribeExplainabilityExportMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribeForecastMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeForecast',
    '/#X-Amz-Target=AmazonForecast.DescribeForecast',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribeForecastMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribeForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.DescribeForecast'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribeForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDescribeForecastMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribeForecastExportJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeForecastExportJob',
    '/#X-Amz-Target=AmazonForecast.DescribeForecastExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribeForecastExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribeForecastExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DescribeForecastExportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribeForecastExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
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
      getPostXAmzTargetAmazonForecastDescribeForecastExportJobMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribeMonitorMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeMonitor',
    '/#X-Amz-Target=AmazonForecast.DescribeMonitor',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribeMonitorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribeMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.DescribeMonitor'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribeMonitor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDescribeMonitorMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribePredictorMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribePredictor',
    '/#X-Amz-Target=AmazonForecast.DescribePredictor',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribePredictorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribePredictorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.DescribePredictor'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribePredictor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDescribePredictorMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribePredictorBacktestExportJobMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob',
    '/#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribePredictorBacktestExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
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
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribePredictorBacktestExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribePredictorBacktestExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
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
      getPostXAmzTargetAmazonForecastDescribePredictorBacktestExportJobMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribeWhatIfAnalysisMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis',
    '/#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribeWhatIfAnalysisMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribeWhatIfAnalysisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribeWhatIfAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDescribeWhatIfAnalysisMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribeWhatIfForecastMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast',
    '/#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribeWhatIfForecastMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribeWhatIfForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribeWhatIfForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastDescribeWhatIfForecastMutationOptions<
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

export function getPostXAmzTargetAmazonForecastDescribeWhatIfForecastExportMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport',
    '/#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastDescribeWhatIfForecastExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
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
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastDescribeWhatIfForecastExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastDescribeWhatIfForecastExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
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
                (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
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
      getPostXAmzTargetAmazonForecastDescribeWhatIfForecastExportMutationOptions<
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

export function getPostXAmzTargetAmazonForecastGetAccuracyMetricsMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.GetAccuracyMetrics',
    '/#X-Amz-Target=AmazonForecast.GetAccuracyMetrics',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastGetAccuracyMetricsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastGetAccuracyMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastGetAccuracyMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastGetAccuracyMetricsMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListDatasetGroupsMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListDatasetGroups',
    '/#X-Amz-Target=AmazonForecast.ListDatasetGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListDatasetGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListDatasetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.ListDatasetGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListDatasetGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastListDatasetGroupsMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListDatasetImportJobsMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListDatasetImportJobs',
    '/#X-Amz-Target=AmazonForecast.ListDatasetImportJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListDatasetImportJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListDatasetImportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.ListDatasetImportJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListDatasetImportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastListDatasetImportJobsMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListDatasetsMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListDatasets',
    '/#X-Amz-Target=AmazonForecast.ListDatasets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListDatasetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListDatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.ListDatasets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListDatasets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastListDatasetsMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListExplainabilitiesMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListExplainabilities',
    '/#X-Amz-Target=AmazonForecast.ListExplainabilities',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListExplainabilitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListExplainabilitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.ListExplainabilities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListExplainabilities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastListExplainabilitiesMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListExplainabilityExportsMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListExplainabilityExports',
    '/#X-Amz-Target=AmazonForecast.ListExplainabilityExports',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListExplainabilityExportsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListExplainabilityExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.ListExplainabilityExports'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListExplainabilityExports<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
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
      getPostXAmzTargetAmazonForecastListExplainabilityExportsMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListForecastExportJobsMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListForecastExportJobs',
    '/#X-Amz-Target=AmazonForecast.ListForecastExportJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListForecastExportJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListForecastExportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.ListForecastExportJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListForecastExportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastListForecastExportJobsMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListForecastsMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListForecasts',
    '/#X-Amz-Target=AmazonForecast.ListForecasts',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListForecastsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListForecastsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.ListForecasts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListForecasts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastListForecastsMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListMonitorEvaluationsMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListMonitorEvaluations',
    '/#X-Amz-Target=AmazonForecast.ListMonitorEvaluations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListMonitorEvaluationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListMonitorEvaluationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.ListMonitorEvaluations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListMonitorEvaluations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastListMonitorEvaluationsMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListMonitorsMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListMonitors',
    '/#X-Amz-Target=AmazonForecast.ListMonitors',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListMonitorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListMonitorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.ListMonitors'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListMonitors<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastListMonitorsMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListPredictorBacktestExportJobsMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs',
    '/#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListPredictorBacktestExportJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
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
          (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListPredictorBacktestExportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListPredictorBacktestExportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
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
                (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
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
      getPostXAmzTargetAmazonForecastListPredictorBacktestExportJobsMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListPredictorsMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListPredictors',
    '/#X-Amz-Target=AmazonForecast.ListPredictors',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListPredictorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListPredictorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.ListPredictors'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListPredictors<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastListPredictorsMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListTagsForResource',
    '/#X-Amz-Target=AmazonForecast.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.ListTagsForResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListWhatIfAnalysesMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses',
    '/#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListWhatIfAnalysesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListWhatIfAnalysesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListWhatIfAnalyses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastListWhatIfAnalysesMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListWhatIfForecastExportsMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports',
    '/#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListWhatIfForecastExportsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListWhatIfForecastExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListWhatIfForecastExports<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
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
      getPostXAmzTargetAmazonForecastListWhatIfForecastExportsMutationOptions<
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

export function getPostXAmzTargetAmazonForecastListWhatIfForecastsMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListWhatIfForecasts',
    '/#X-Amz-Target=AmazonForecast.ListWhatIfForecasts',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastListWhatIfForecastsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastListWhatIfForecastsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastListWhatIfForecasts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastListWhatIfForecastsMutationOptions<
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

export function getPostXAmzTargetAmazonForecastResumeResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ResumeResource',
    '/#X-Amz-Target=AmazonForecast.ResumeResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastResumeResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastResumeResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.ResumeResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastResumeResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastResumeResourceMutationOptions<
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

export function getPostXAmzTargetAmazonForecastStopResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.StopResource',
    '/#X-Amz-Target=AmazonForecast.StopResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastStopResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastStopResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.StopResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastStopResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastStopResourceMutationOptions<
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

export function getPostXAmzTargetAmazonForecastTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.TagResource',
    '/#X-Amz-Target=AmazonForecast.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastTagResourceMutationOptions<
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

export function getPostXAmzTargetAmazonForecastUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.UntagResource',
    '/#X-Amz-Target=AmazonForecast.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastUntagResourceMutationOptions<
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

export function getPostXAmzTargetAmazonForecastUpdateDatasetGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonForecast.UpdateDatasetGroup',
    '/#X-Amz-Target=AmazonForecast.UpdateDatasetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonForecastUpdateDatasetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonForecastUpdateDatasetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonForecastUpdateDatasetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonForecastUpdateDatasetGroupMutationOptions<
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
