import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAmazonML20141212AddTagsKey() {
  return ['#X-Amz-Target=AmazonML_20141212.AddTags'] as const
}

export function getXAmzTargetAmazonML20141212CreateBatchPredictionKey() {
  return ['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction'] as const
}

export function getXAmzTargetAmazonML20141212CreateDataSourceFromRDSKey() {
  return ['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS'] as const
}

export function getXAmzTargetAmazonML20141212CreateDataSourceFromRedshiftKey() {
  return ['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift'] as const
}

export function getXAmzTargetAmazonML20141212CreateDataSourceFromS3Key() {
  return ['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3'] as const
}

export function getXAmzTargetAmazonML20141212CreateEvaluationKey() {
  return ['#X-Amz-Target=AmazonML_20141212.CreateEvaluation'] as const
}

export function getXAmzTargetAmazonML20141212CreateMLModelKey() {
  return ['#X-Amz-Target=AmazonML_20141212.CreateMLModel'] as const
}

export function getXAmzTargetAmazonML20141212CreateRealtimeEndpointKey() {
  return ['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint'] as const
}

export function getXAmzTargetAmazonML20141212DeleteBatchPredictionKey() {
  return ['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction'] as const
}

export function getXAmzTargetAmazonML20141212DeleteDataSourceKey() {
  return ['#X-Amz-Target=AmazonML_20141212.DeleteDataSource'] as const
}

export function getXAmzTargetAmazonML20141212DeleteEvaluationKey() {
  return ['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation'] as const
}

export function getXAmzTargetAmazonML20141212DeleteMLModelKey() {
  return ['#X-Amz-Target=AmazonML_20141212.DeleteMLModel'] as const
}

export function getXAmzTargetAmazonML20141212DeleteRealtimeEndpointKey() {
  return ['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint'] as const
}

export function getXAmzTargetAmazonML20141212DeleteTagsKey() {
  return ['#X-Amz-Target=AmazonML_20141212.DeleteTags'] as const
}

export function getXAmzTargetAmazonML20141212DescribeBatchPredictionsKey() {
  return ['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions'] as const
}

export function getXAmzTargetAmazonML20141212DescribeDataSourcesKey() {
  return ['#X-Amz-Target=AmazonML_20141212.DescribeDataSources'] as const
}

export function getXAmzTargetAmazonML20141212DescribeEvaluationsKey() {
  return ['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations'] as const
}

export function getXAmzTargetAmazonML20141212DescribeMLModelsKey() {
  return ['#X-Amz-Target=AmazonML_20141212.DescribeMLModels'] as const
}

export function getXAmzTargetAmazonML20141212DescribeTagsKey() {
  return ['#X-Amz-Target=AmazonML_20141212.DescribeTags'] as const
}

export function getXAmzTargetAmazonML20141212GetBatchPredictionKey() {
  return ['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction'] as const
}

export function getXAmzTargetAmazonML20141212GetDataSourceKey() {
  return ['#X-Amz-Target=AmazonML_20141212.GetDataSource'] as const
}

export function getXAmzTargetAmazonML20141212GetEvaluationKey() {
  return ['#X-Amz-Target=AmazonML_20141212.GetEvaluation'] as const
}

export function getXAmzTargetAmazonML20141212GetMLModelKey() {
  return ['#X-Amz-Target=AmazonML_20141212.GetMLModel'] as const
}

export function getXAmzTargetAmazonML20141212PredictKey() {
  return ['#X-Amz-Target=AmazonML_20141212.Predict'] as const
}

export function getXAmzTargetAmazonML20141212UpdateBatchPredictionKey() {
  return ['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction'] as const
}

export function getXAmzTargetAmazonML20141212UpdateDataSourceKey() {
  return ['#X-Amz-Target=AmazonML_20141212.UpdateDataSource'] as const
}

export function getXAmzTargetAmazonML20141212UpdateEvaluationKey() {
  return ['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation'] as const
}

export function getXAmzTargetAmazonML20141212UpdateMLModelKey() {
  return ['#X-Amz-Target=AmazonML_20141212.UpdateMLModel'] as const
}

export function getPostXAmzTargetAmazonML20141212AddTagsKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.AddTags',
    '/#X-Amz-Target=AmazonML_20141212.AddTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212AddTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212AddTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.AddTags'].post(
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

export function getPostXAmzTargetAmazonML20141212CreateBatchPredictionKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction',
    '/#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212CreateBatchPrediction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212CreateBatchPredictionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212CreateDataSourceFromRDSKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS',
    '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212CreateDataSourceFromRDS<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212CreateDataSourceFromRDSKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212CreateDataSourceFromRedshiftKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift',
    '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212CreateDataSourceFromRedshift<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212CreateDataSourceFromRedshiftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212CreateDataSourceFromS3Key() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3',
    '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212CreateDataSourceFromS3<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212CreateDataSourceFromS3Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212CreateEvaluationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateEvaluation',
    '/#X-Amz-Target=AmazonML_20141212.CreateEvaluation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212CreateEvaluation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212CreateEvaluationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.CreateEvaluation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212CreateMLModelKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateMLModel',
    '/#X-Amz-Target=AmazonML_20141212.CreateMLModel',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212CreateMLModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212CreateMLModelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.CreateMLModel'].post(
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

export function getPostXAmzTargetAmazonML20141212CreateRealtimeEndpointKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint',
    '/#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212CreateRealtimeEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212CreateRealtimeEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212DeleteBatchPredictionKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction',
    '/#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212DeleteBatchPrediction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212DeleteBatchPredictionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212DeleteDataSourceKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DeleteDataSource',
    '/#X-Amz-Target=AmazonML_20141212.DeleteDataSource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212DeleteDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212DeleteDataSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.DeleteDataSource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212DeleteEvaluationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DeleteEvaluation',
    '/#X-Amz-Target=AmazonML_20141212.DeleteEvaluation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212DeleteEvaluation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212DeleteEvaluationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.DeleteEvaluation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212DeleteMLModelKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DeleteMLModel',
    '/#X-Amz-Target=AmazonML_20141212.DeleteMLModel',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212DeleteMLModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212DeleteMLModelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.DeleteMLModel'].post(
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

export function getPostXAmzTargetAmazonML20141212DeleteRealtimeEndpointKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint',
    '/#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212DeleteRealtimeEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212DeleteRealtimeEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212DeleteTagsKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DeleteTags',
    '/#X-Amz-Target=AmazonML_20141212.DeleteTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212DeleteTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212DeleteTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.DeleteTags'].post(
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

export function getPostXAmzTargetAmazonML20141212DescribeBatchPredictionsKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions',
    '/#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212DescribeBatchPredictions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212DescribeBatchPredictionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212DescribeDataSourcesKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DescribeDataSources',
    '/#X-Amz-Target=AmazonML_20141212.DescribeDataSources',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212DescribeDataSources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212DescribeDataSourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.DescribeDataSources'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212DescribeEvaluationsKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DescribeEvaluations',
    '/#X-Amz-Target=AmazonML_20141212.DescribeEvaluations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212DescribeEvaluations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212DescribeEvaluationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.DescribeEvaluations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212DescribeMLModelsKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DescribeMLModels',
    '/#X-Amz-Target=AmazonML_20141212.DescribeMLModels',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212DescribeMLModels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212DescribeMLModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.DescribeMLModels'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212DescribeTagsKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DescribeTags',
    '/#X-Amz-Target=AmazonML_20141212.DescribeTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212DescribeTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212DescribeTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.DescribeTags'].post(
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

export function getPostXAmzTargetAmazonML20141212GetBatchPredictionKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.GetBatchPrediction',
    '/#X-Amz-Target=AmazonML_20141212.GetBatchPrediction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212GetBatchPrediction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212GetBatchPredictionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.GetBatchPrediction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212GetDataSourceKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.GetDataSource',
    '/#X-Amz-Target=AmazonML_20141212.GetDataSource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212GetDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212GetDataSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.GetDataSource'].post(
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

export function getPostXAmzTargetAmazonML20141212GetEvaluationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.GetEvaluation',
    '/#X-Amz-Target=AmazonML_20141212.GetEvaluation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212GetEvaluation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212GetEvaluationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.GetEvaluation'].post(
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

export function getPostXAmzTargetAmazonML20141212GetMLModelKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.GetMLModel',
    '/#X-Amz-Target=AmazonML_20141212.GetMLModel',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212GetMLModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212GetMLModelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.GetMLModel'].post(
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

export function getPostXAmzTargetAmazonML20141212PredictKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.Predict',
    '/#X-Amz-Target=AmazonML_20141212.Predict',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212Predict<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212PredictKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.Predict'].post(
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

export function getPostXAmzTargetAmazonML20141212UpdateBatchPredictionKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction',
    '/#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212UpdateBatchPrediction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212UpdateBatchPredictionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212UpdateDataSourceKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.UpdateDataSource',
    '/#X-Amz-Target=AmazonML_20141212.UpdateDataSource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212UpdateDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212UpdateDataSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.UpdateDataSource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212UpdateEvaluationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.UpdateEvaluation',
    '/#X-Amz-Target=AmazonML_20141212.UpdateEvaluation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212UpdateEvaluation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212UpdateEvaluationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonML_20141212.UpdateEvaluation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonML20141212UpdateMLModelKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.UpdateMLModel',
    '/#X-Amz-Target=AmazonML_20141212.UpdateMLModel',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonML20141212UpdateMLModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonML20141212UpdateMLModelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']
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
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.UpdateMLModel'].post(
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
