import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAmazonML20141212AddTagsMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.AddTags',
    '/#X-Amz-Target=AmazonML_20141212.AddTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212AddTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212AddTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.AddTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212AddTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.AddTags']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212AddTagsMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212CreateBatchPredictionMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction',
    '/#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212CreateBatchPredictionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212CreateBatchPredictionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212CreateBatchPrediction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212CreateBatchPredictionMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212CreateDataSourceFromRDSMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS',
    '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212CreateDataSourceFromRDSMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212CreateDataSourceFromRDSMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212CreateDataSourceFromRDS<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS']['post']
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
      getPostXAmzTargetAmazonML20141212CreateDataSourceFromRDSMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212CreateDataSourceFromRedshiftMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift',
    '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212CreateDataSourceFromRedshiftMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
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
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212CreateDataSourceFromRedshiftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212CreateDataSourceFromRedshift<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift']['post']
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
      getPostXAmzTargetAmazonML20141212CreateDataSourceFromRedshiftMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212CreateDataSourceFromS3MutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3',
    '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212CreateDataSourceFromS3MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212CreateDataSourceFromS3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212CreateDataSourceFromS3<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212CreateDataSourceFromS3MutationOptions<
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

export function getPostXAmzTargetAmazonML20141212CreateEvaluationMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateEvaluation',
    '/#X-Amz-Target=AmazonML_20141212.CreateEvaluation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212CreateEvaluationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212CreateEvaluationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.CreateEvaluation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212CreateEvaluation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateEvaluation']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212CreateEvaluationMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212CreateMLModelMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateMLModel',
    '/#X-Amz-Target=AmazonML_20141212.CreateMLModel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212CreateMLModelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212CreateMLModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.CreateMLModel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212CreateMLModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateMLModel']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212CreateMLModelMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212CreateRealtimeEndpointMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint',
    '/#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212CreateRealtimeEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212CreateRealtimeEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212CreateRealtimeEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212CreateRealtimeEndpointMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212DeleteBatchPredictionMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction',
    '/#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212DeleteBatchPredictionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212DeleteBatchPredictionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212DeleteBatchPrediction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212DeleteBatchPredictionMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212DeleteDataSourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DeleteDataSource',
    '/#X-Amz-Target=AmazonML_20141212.DeleteDataSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212DeleteDataSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212DeleteDataSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.DeleteDataSource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212DeleteDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteDataSource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212DeleteDataSourceMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212DeleteEvaluationMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DeleteEvaluation',
    '/#X-Amz-Target=AmazonML_20141212.DeleteEvaluation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212DeleteEvaluationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212DeleteEvaluationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212DeleteEvaluation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteEvaluation']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212DeleteEvaluationMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212DeleteMLModelMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DeleteMLModel',
    '/#X-Amz-Target=AmazonML_20141212.DeleteMLModel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212DeleteMLModelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212DeleteMLModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.DeleteMLModel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212DeleteMLModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteMLModel']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212DeleteMLModelMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212DeleteRealtimeEndpointMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint',
    '/#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212DeleteRealtimeEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212DeleteRealtimeEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212DeleteRealtimeEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212DeleteRealtimeEndpointMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212DeleteTagsMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DeleteTags',
    '/#X-Amz-Target=AmazonML_20141212.DeleteTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212DeleteTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212DeleteTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.DeleteTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212DeleteTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DeleteTags']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212DeleteTagsMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212DescribeBatchPredictionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions',
    '/#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212DescribeBatchPredictionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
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
          (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212DescribeBatchPredictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212DescribeBatchPredictions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions']['post']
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
      getPostXAmzTargetAmazonML20141212DescribeBatchPredictionsMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212DescribeDataSourcesMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DescribeDataSources',
    '/#X-Amz-Target=AmazonML_20141212.DescribeDataSources',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212DescribeDataSourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212DescribeDataSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonML_20141212.DescribeDataSources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212DescribeDataSources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeDataSources']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212DescribeDataSourcesMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212DescribeEvaluationsMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DescribeEvaluations',
    '/#X-Amz-Target=AmazonML_20141212.DescribeEvaluations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212DescribeEvaluationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212DescribeEvaluationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonML_20141212.DescribeEvaluations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212DescribeEvaluations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeEvaluations']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212DescribeEvaluationsMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212DescribeMLModelsMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DescribeMLModels',
    '/#X-Amz-Target=AmazonML_20141212.DescribeMLModels',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212DescribeMLModelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212DescribeMLModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.DescribeMLModels'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212DescribeMLModels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeMLModels']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212DescribeMLModelsMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212DescribeTagsMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.DescribeTags',
    '/#X-Amz-Target=AmazonML_20141212.DescribeTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212DescribeTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212DescribeTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.DescribeTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212DescribeTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.DescribeTags']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212DescribeTagsMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212GetBatchPredictionMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.GetBatchPrediction',
    '/#X-Amz-Target=AmazonML_20141212.GetBatchPrediction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212GetBatchPredictionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212GetBatchPredictionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonML_20141212.GetBatchPrediction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212GetBatchPrediction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetBatchPrediction']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212GetBatchPredictionMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212GetDataSourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.GetDataSource',
    '/#X-Amz-Target=AmazonML_20141212.GetDataSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212GetDataSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212GetDataSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.GetDataSource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212GetDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetDataSource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212GetDataSourceMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212GetEvaluationMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.GetEvaluation',
    '/#X-Amz-Target=AmazonML_20141212.GetEvaluation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212GetEvaluationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212GetEvaluationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.GetEvaluation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212GetEvaluation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetEvaluation']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212GetEvaluationMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212GetMLModelMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.GetMLModel',
    '/#X-Amz-Target=AmazonML_20141212.GetMLModel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212GetMLModelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212GetMLModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.GetMLModel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212GetMLModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.GetMLModel']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212GetMLModelMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212PredictMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.Predict',
    '/#X-Amz-Target=AmazonML_20141212.Predict',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212PredictMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212PredictMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.Predict'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212Predict<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.Predict']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212PredictMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212UpdateBatchPredictionMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction',
    '/#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212UpdateBatchPredictionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212UpdateBatchPredictionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212UpdateBatchPrediction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212UpdateBatchPredictionMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212UpdateDataSourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.UpdateDataSource',
    '/#X-Amz-Target=AmazonML_20141212.UpdateDataSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212UpdateDataSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212UpdateDataSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.UpdateDataSource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212UpdateDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateDataSource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212UpdateDataSourceMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212UpdateEvaluationMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.UpdateEvaluation',
    '/#X-Amz-Target=AmazonML_20141212.UpdateEvaluation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212UpdateEvaluationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212UpdateEvaluationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212UpdateEvaluation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateEvaluation']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212UpdateEvaluationMutationOptions<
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

export function getPostXAmzTargetAmazonML20141212UpdateMLModelMutationKey() {
  return [
    '#X-Amz-Target=AmazonML_20141212.UpdateMLModel',
    '/#X-Amz-Target=AmazonML_20141212.UpdateMLModel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonML20141212UpdateMLModelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonML20141212UpdateMLModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonML_20141212.UpdateMLModel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonML20141212UpdateMLModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonML_20141212.UpdateMLModel']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonML20141212UpdateMLModelMutationOptions<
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
