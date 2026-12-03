import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceCreateDatasetKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceSchedulerKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroupKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModelKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDatasetKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceSchedulerKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroupKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModelKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJobKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDatasetKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceSchedulerKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroupKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModelKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutionsKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulersKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelsKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceListModelsKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJobKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceSchedulerKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceSchedulerKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceTagResourceKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceUntagResourceKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceSchedulerKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler'] as const
}

export function getXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroupKey() {
  return ['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup'] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateDatasetMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateDataset<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateDatasetMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceSchedulerMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceSchedulerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceSchedulerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceScheduler<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceSchedulerMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabel<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroupMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModelMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModel<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModelMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDatasetMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDataset<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDatasetMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceSchedulerMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceSchedulerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceSchedulerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceScheduler<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceSchedulerMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabel<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroupMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModelMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModel<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModelMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJobMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJobMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDatasetMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataset<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDatasetMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceSchedulerMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceSchedulerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceSchedulerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceScheduler<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceSchedulerMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabel<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroupMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModelMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModel<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModelMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutionsMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutionsMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulersMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulersMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelsMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceListLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelsMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListModelsMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListModelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceListModels<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListModelsMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJobMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJobMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceSchedulerMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceSchedulerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceSchedulerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceScheduler<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceSchedulerMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceSchedulerMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceSchedulerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceSchedulerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceScheduler<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceSchedulerMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceUntagResourceMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceSchedulerMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceSchedulerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceSchedulerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceScheduler<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceSchedulerMutationOptions<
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

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup',
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup']['post']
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
          (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup']['post']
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
                (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup']['post']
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
      getPostXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroupMutationOptions<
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
