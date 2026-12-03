import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAmazonForecastCreateAutoPredictorKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateAutoPredictor',
    '/#X-Amz-Target=AmazonForecast.CreateAutoPredictor',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreateAutoPredictor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreateAutoPredictorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateAutoPredictor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.CreateAutoPredictor'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastCreateDatasetKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateDataset',
    '/#X-Amz-Target=AmazonForecast.CreateDataset',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreateDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreateDatasetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateDataset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.CreateDataset'].post(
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

export function getPostXAmzTargetAmazonForecastCreateDatasetGroupKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateDatasetGroup',
    '/#X-Amz-Target=AmazonForecast.CreateDatasetGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreateDatasetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreateDatasetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.CreateDatasetGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastCreateDatasetImportJobKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateDatasetImportJob',
    '/#X-Amz-Target=AmazonForecast.CreateDatasetImportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreateDatasetImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreateDatasetImportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateDatasetImportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.CreateDatasetImportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastCreateExplainabilityKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateExplainability',
    '/#X-Amz-Target=AmazonForecast.CreateExplainability',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreateExplainability<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreateExplainabilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainability']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.CreateExplainability'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastCreateExplainabilityExportKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateExplainabilityExport',
    '/#X-Amz-Target=AmazonForecast.CreateExplainabilityExport',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreateExplainabilityExport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreateExplainabilityExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateExplainabilityExport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.CreateExplainabilityExport'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastCreateForecastKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateForecast',
    '/#X-Amz-Target=AmazonForecast.CreateForecast',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreateForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreateForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecast']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.CreateForecast'].post(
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

export function getPostXAmzTargetAmazonForecastCreateForecastExportJobKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateForecastExportJob',
    '/#X-Amz-Target=AmazonForecast.CreateForecastExportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreateForecastExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreateForecastExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateForecastExportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.CreateForecastExportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastCreateMonitorKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateMonitor',
    '/#X-Amz-Target=AmazonForecast.CreateMonitor',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreateMonitor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreateMonitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateMonitor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.CreateMonitor'].post(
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

export function getPostXAmzTargetAmazonForecastCreatePredictorKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreatePredictor',
    '/#X-Amz-Target=AmazonForecast.CreatePredictor',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreatePredictor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreatePredictorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.CreatePredictor'].post(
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

export function getPostXAmzTargetAmazonForecastCreatePredictorBacktestExportJobKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob',
    '/#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreatePredictorBacktestExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreatePredictorBacktestExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastCreateWhatIfAnalysisKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis',
    '/#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreateWhatIfAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreateWhatIfAnalysisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastCreateWhatIfForecastKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateWhatIfForecast',
    '/#X-Amz-Target=AmazonForecast.CreateWhatIfForecast',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreateWhatIfForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreateWhatIfForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecast']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.CreateWhatIfForecast'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastCreateWhatIfForecastExportKey() {
  return [
    '#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport',
    '/#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastCreateWhatIfForecastExport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastCreateWhatIfForecastExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDeleteDatasetKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteDataset',
    '/#X-Amz-Target=AmazonForecast.DeleteDataset',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeleteDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeleteDatasetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDataset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.DeleteDataset'].post(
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

export function getPostXAmzTargetAmazonForecastDeleteDatasetGroupKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteDatasetGroup',
    '/#X-Amz-Target=AmazonForecast.DeleteDatasetGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeleteDatasetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeleteDatasetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DeleteDatasetGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDeleteDatasetImportJobKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob',
    '/#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeleteDatasetImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeleteDatasetImportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDeleteExplainabilityKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteExplainability',
    '/#X-Amz-Target=AmazonForecast.DeleteExplainability',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeleteExplainability<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeleteExplainabilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainability']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DeleteExplainability'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDeleteExplainabilityExportKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport',
    '/#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeleteExplainabilityExport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeleteExplainabilityExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDeleteForecastKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteForecast',
    '/#X-Amz-Target=AmazonForecast.DeleteForecast',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeleteForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeleteForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecast']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.DeleteForecast'].post(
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

export function getPostXAmzTargetAmazonForecastDeleteForecastExportJobKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteForecastExportJob',
    '/#X-Amz-Target=AmazonForecast.DeleteForecastExportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeleteForecastExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeleteForecastExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteForecastExportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DeleteForecastExportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDeleteMonitorKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteMonitor',
    '/#X-Amz-Target=AmazonForecast.DeleteMonitor',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeleteMonitor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeleteMonitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteMonitor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.DeleteMonitor'].post(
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

export function getPostXAmzTargetAmazonForecastDeletePredictorKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeletePredictor',
    '/#X-Amz-Target=AmazonForecast.DeletePredictor',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeletePredictor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeletePredictorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.DeletePredictor'].post(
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

export function getPostXAmzTargetAmazonForecastDeletePredictorBacktestExportJobKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob',
    '/#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeletePredictorBacktestExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeletePredictorBacktestExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDeleteResourceTreeKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteResourceTree',
    '/#X-Amz-Target=AmazonForecast.DeleteResourceTree',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeleteResourceTree<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeleteResourceTreeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteResourceTree']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DeleteResourceTree'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDeleteWhatIfAnalysisKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis',
    '/#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeleteWhatIfAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeleteWhatIfAnalysisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDeleteWhatIfForecastKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast',
    '/#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeleteWhatIfForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeleteWhatIfForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDeleteWhatIfForecastExportKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport',
    '/#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDeleteWhatIfForecastExport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDeleteWhatIfForecastExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDescribeAutoPredictorKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeAutoPredictor',
    '/#X-Amz-Target=AmazonForecast.DescribeAutoPredictor',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribeAutoPredictor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribeAutoPredictorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeAutoPredictor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DescribeAutoPredictor'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDescribeDatasetKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeDataset',
    '/#X-Amz-Target=AmazonForecast.DescribeDataset',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribeDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribeDatasetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDataset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.DescribeDataset'].post(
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

export function getPostXAmzTargetAmazonForecastDescribeDatasetGroupKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeDatasetGroup',
    '/#X-Amz-Target=AmazonForecast.DescribeDatasetGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribeDatasetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribeDatasetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DescribeDatasetGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDescribeDatasetImportJobKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob',
    '/#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribeDatasetImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribeDatasetImportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDescribeExplainabilityKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeExplainability',
    '/#X-Amz-Target=AmazonForecast.DescribeExplainability',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribeExplainability<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribeExplainabilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainability']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DescribeExplainability'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDescribeExplainabilityExportKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport',
    '/#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribeExplainabilityExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribeExplainabilityExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDescribeForecastKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeForecast',
    '/#X-Amz-Target=AmazonForecast.DescribeForecast',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribeForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribeForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecast']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.DescribeForecast'].post(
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

export function getPostXAmzTargetAmazonForecastDescribeForecastExportJobKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeForecastExportJob',
    '/#X-Amz-Target=AmazonForecast.DescribeForecastExportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribeForecastExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribeForecastExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeForecastExportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DescribeForecastExportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDescribeMonitorKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeMonitor',
    '/#X-Amz-Target=AmazonForecast.DescribeMonitor',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribeMonitor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribeMonitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeMonitor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.DescribeMonitor'].post(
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

export function getPostXAmzTargetAmazonForecastDescribePredictorKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribePredictor',
    '/#X-Amz-Target=AmazonForecast.DescribePredictor',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribePredictor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribePredictorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.DescribePredictor'].post(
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

export function getPostXAmzTargetAmazonForecastDescribePredictorBacktestExportJobKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob',
    '/#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribePredictorBacktestExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribePredictorBacktestExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDescribeWhatIfAnalysisKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis',
    '/#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribeWhatIfAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribeWhatIfAnalysisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDescribeWhatIfForecastKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast',
    '/#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribeWhatIfForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribeWhatIfForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastDescribeWhatIfForecastExportKey() {
  return [
    '#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport',
    '/#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastDescribeWhatIfForecastExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastDescribeWhatIfForecastExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastGetAccuracyMetricsKey() {
  return [
    '#X-Amz-Target=AmazonForecast.GetAccuracyMetrics',
    '/#X-Amz-Target=AmazonForecast.GetAccuracyMetrics',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastGetAccuracyMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastGetAccuracyMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.GetAccuracyMetrics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.GetAccuracyMetrics'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastListDatasetGroupsKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListDatasetGroups',
    '/#X-Amz-Target=AmazonForecast.ListDatasetGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListDatasetGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListDatasetGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.ListDatasetGroups'].post(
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

export function getPostXAmzTargetAmazonForecastListDatasetImportJobsKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListDatasetImportJobs',
    '/#X-Amz-Target=AmazonForecast.ListDatasetImportJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListDatasetImportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListDatasetImportJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasetImportJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.ListDatasetImportJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastListDatasetsKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListDatasets',
    '/#X-Amz-Target=AmazonForecast.ListDatasets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListDatasets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListDatasetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListDatasets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.ListDatasets'].post(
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

export function getPostXAmzTargetAmazonForecastListExplainabilitiesKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListExplainabilities',
    '/#X-Amz-Target=AmazonForecast.ListExplainabilities',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListExplainabilities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListExplainabilitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.ListExplainabilities'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastListExplainabilityExportsKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListExplainabilityExports',
    '/#X-Amz-Target=AmazonForecast.ListExplainabilityExports',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListExplainabilityExports<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListExplainabilityExportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListExplainabilityExports']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.ListExplainabilityExports'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastListForecastExportJobsKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListForecastExportJobs',
    '/#X-Amz-Target=AmazonForecast.ListForecastExportJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListForecastExportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListForecastExportJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListForecastExportJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.ListForecastExportJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastListForecastsKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListForecasts',
    '/#X-Amz-Target=AmazonForecast.ListForecasts',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListForecasts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListForecastsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListForecasts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.ListForecasts'].post(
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

export function getPostXAmzTargetAmazonForecastListMonitorEvaluationsKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListMonitorEvaluations',
    '/#X-Amz-Target=AmazonForecast.ListMonitorEvaluations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListMonitorEvaluations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListMonitorEvaluationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitorEvaluations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.ListMonitorEvaluations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastListMonitorsKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListMonitors',
    '/#X-Amz-Target=AmazonForecast.ListMonitors',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListMonitors<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListMonitorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListMonitors']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.ListMonitors'].post(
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

export function getPostXAmzTargetAmazonForecastListPredictorBacktestExportJobsKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs',
    '/#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListPredictorBacktestExportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListPredictorBacktestExportJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastListPredictorsKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListPredictors',
    '/#X-Amz-Target=AmazonForecast.ListPredictors',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListPredictors<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListPredictorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListPredictors']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.ListPredictors'].post(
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

export function getPostXAmzTargetAmazonForecastListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListTagsForResource',
    '/#X-Amz-Target=AmazonForecast.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastListWhatIfAnalysesKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses',
    '/#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListWhatIfAnalyses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListWhatIfAnalysesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastListWhatIfForecastExportsKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports',
    '/#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListWhatIfForecastExports<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListWhatIfForecastExportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastListWhatIfForecastsKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ListWhatIfForecasts',
    '/#X-Amz-Target=AmazonForecast.ListWhatIfForecasts',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastListWhatIfForecasts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastListWhatIfForecastsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ListWhatIfForecasts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.ListWhatIfForecasts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastResumeResourceKey() {
  return [
    '#X-Amz-Target=AmazonForecast.ResumeResource',
    '/#X-Amz-Target=AmazonForecast.ResumeResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastResumeResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastResumeResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.ResumeResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.ResumeResource'].post(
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

export function getPostXAmzTargetAmazonForecastStopResourceKey() {
  return [
    '#X-Amz-Target=AmazonForecast.StopResource',
    '/#X-Amz-Target=AmazonForecast.StopResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastStopResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastStopResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.StopResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.StopResource'].post(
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

export function getPostXAmzTargetAmazonForecastTagResourceKey() {
  return [
    '#X-Amz-Target=AmazonForecast.TagResource',
    '/#X-Amz-Target=AmazonForecast.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.TagResource'].post(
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

export function getPostXAmzTargetAmazonForecastUntagResourceKey() {
  return [
    '#X-Amz-Target=AmazonForecast.UntagResource',
    '/#X-Amz-Target=AmazonForecast.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonForecast.UntagResource'].post(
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

export function getPostXAmzTargetAmazonForecastUpdateDatasetGroupKey() {
  return [
    '#X-Amz-Target=AmazonForecast.UpdateDatasetGroup',
    '/#X-Amz-Target=AmazonForecast.UpdateDatasetGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastUpdateDatasetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastUpdateDatasetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecast.UpdateDatasetGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecast.UpdateDatasetGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
