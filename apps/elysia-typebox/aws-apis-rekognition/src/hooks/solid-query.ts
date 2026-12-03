import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetRekognitionServiceAssociateFacesKey() {
  return ['#X-Amz-Target=RekognitionService.AssociateFaces'] as const
}

export function getXAmzTargetRekognitionServiceCompareFacesKey() {
  return ['#X-Amz-Target=RekognitionService.CompareFaces'] as const
}

export function getXAmzTargetRekognitionServiceCopyProjectVersionKey() {
  return ['#X-Amz-Target=RekognitionService.CopyProjectVersion'] as const
}

export function getXAmzTargetRekognitionServiceCreateCollectionKey() {
  return ['#X-Amz-Target=RekognitionService.CreateCollection'] as const
}

export function getXAmzTargetRekognitionServiceCreateDatasetKey() {
  return ['#X-Amz-Target=RekognitionService.CreateDataset'] as const
}

export function getXAmzTargetRekognitionServiceCreateFaceLivenessSessionKey() {
  return ['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession'] as const
}

export function getXAmzTargetRekognitionServiceCreateProjectKey() {
  return ['#X-Amz-Target=RekognitionService.CreateProject'] as const
}

export function getXAmzTargetRekognitionServiceCreateProjectVersionKey() {
  return ['#X-Amz-Target=RekognitionService.CreateProjectVersion'] as const
}

export function getXAmzTargetRekognitionServiceCreateStreamProcessorKey() {
  return ['#X-Amz-Target=RekognitionService.CreateStreamProcessor'] as const
}

export function getXAmzTargetRekognitionServiceCreateUserKey() {
  return ['#X-Amz-Target=RekognitionService.CreateUser'] as const
}

export function getXAmzTargetRekognitionServiceDeleteCollectionKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteCollection'] as const
}

export function getXAmzTargetRekognitionServiceDeleteDatasetKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteDataset'] as const
}

export function getXAmzTargetRekognitionServiceDeleteFacesKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteFaces'] as const
}

export function getXAmzTargetRekognitionServiceDeleteProjectKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteProject'] as const
}

export function getXAmzTargetRekognitionServiceDeleteProjectPolicyKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteProjectPolicy'] as const
}

export function getXAmzTargetRekognitionServiceDeleteProjectVersionKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteProjectVersion'] as const
}

export function getXAmzTargetRekognitionServiceDeleteStreamProcessorKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteStreamProcessor'] as const
}

export function getXAmzTargetRekognitionServiceDeleteUserKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteUser'] as const
}

export function getXAmzTargetRekognitionServiceDescribeCollectionKey() {
  return ['#X-Amz-Target=RekognitionService.DescribeCollection'] as const
}

export function getXAmzTargetRekognitionServiceDescribeDatasetKey() {
  return ['#X-Amz-Target=RekognitionService.DescribeDataset'] as const
}

export function getXAmzTargetRekognitionServiceDescribeProjectVersionsKey() {
  return ['#X-Amz-Target=RekognitionService.DescribeProjectVersions'] as const
}

export function getXAmzTargetRekognitionServiceDescribeProjectsKey() {
  return ['#X-Amz-Target=RekognitionService.DescribeProjects'] as const
}

export function getXAmzTargetRekognitionServiceDescribeStreamProcessorKey() {
  return ['#X-Amz-Target=RekognitionService.DescribeStreamProcessor'] as const
}

export function getXAmzTargetRekognitionServiceDetectCustomLabelsKey() {
  return ['#X-Amz-Target=RekognitionService.DetectCustomLabels'] as const
}

export function getXAmzTargetRekognitionServiceDetectFacesKey() {
  return ['#X-Amz-Target=RekognitionService.DetectFaces'] as const
}

export function getXAmzTargetRekognitionServiceDetectLabelsKey() {
  return ['#X-Amz-Target=RekognitionService.DetectLabels'] as const
}

export function getXAmzTargetRekognitionServiceDetectModerationLabelsKey() {
  return ['#X-Amz-Target=RekognitionService.DetectModerationLabels'] as const
}

export function getXAmzTargetRekognitionServiceDetectProtectiveEquipmentKey() {
  return ['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment'] as const
}

export function getXAmzTargetRekognitionServiceDetectTextKey() {
  return ['#X-Amz-Target=RekognitionService.DetectText'] as const
}

export function getXAmzTargetRekognitionServiceDisassociateFacesKey() {
  return ['#X-Amz-Target=RekognitionService.DisassociateFaces'] as const
}

export function getXAmzTargetRekognitionServiceDistributeDatasetEntriesKey() {
  return ['#X-Amz-Target=RekognitionService.DistributeDatasetEntries'] as const
}

export function getXAmzTargetRekognitionServiceGetCelebrityInfoKey() {
  return ['#X-Amz-Target=RekognitionService.GetCelebrityInfo'] as const
}

export function getXAmzTargetRekognitionServiceGetCelebrityRecognitionKey() {
  return ['#X-Amz-Target=RekognitionService.GetCelebrityRecognition'] as const
}

export function getXAmzTargetRekognitionServiceGetContentModerationKey() {
  return ['#X-Amz-Target=RekognitionService.GetContentModeration'] as const
}

export function getXAmzTargetRekognitionServiceGetFaceDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.GetFaceDetection'] as const
}

export function getXAmzTargetRekognitionServiceGetFaceLivenessSessionResultsKey() {
  return ['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults'] as const
}

export function getXAmzTargetRekognitionServiceGetFaceSearchKey() {
  return ['#X-Amz-Target=RekognitionService.GetFaceSearch'] as const
}

export function getXAmzTargetRekognitionServiceGetLabelDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.GetLabelDetection'] as const
}

export function getXAmzTargetRekognitionServiceGetPersonTrackingKey() {
  return ['#X-Amz-Target=RekognitionService.GetPersonTracking'] as const
}

export function getXAmzTargetRekognitionServiceGetSegmentDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.GetSegmentDetection'] as const
}

export function getXAmzTargetRekognitionServiceGetTextDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.GetTextDetection'] as const
}

export function getXAmzTargetRekognitionServiceIndexFacesKey() {
  return ['#X-Amz-Target=RekognitionService.IndexFaces'] as const
}

export function getXAmzTargetRekognitionServiceListCollectionsKey() {
  return ['#X-Amz-Target=RekognitionService.ListCollections'] as const
}

export function getXAmzTargetRekognitionServiceListDatasetEntriesKey() {
  return ['#X-Amz-Target=RekognitionService.ListDatasetEntries'] as const
}

export function getXAmzTargetRekognitionServiceListDatasetLabelsKey() {
  return ['#X-Amz-Target=RekognitionService.ListDatasetLabels'] as const
}

export function getXAmzTargetRekognitionServiceListFacesKey() {
  return ['#X-Amz-Target=RekognitionService.ListFaces'] as const
}

export function getXAmzTargetRekognitionServiceListProjectPoliciesKey() {
  return ['#X-Amz-Target=RekognitionService.ListProjectPolicies'] as const
}

export function getXAmzTargetRekognitionServiceListStreamProcessorsKey() {
  return ['#X-Amz-Target=RekognitionService.ListStreamProcessors'] as const
}

export function getXAmzTargetRekognitionServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=RekognitionService.ListTagsForResource'] as const
}

export function getXAmzTargetRekognitionServiceListUsersKey() {
  return ['#X-Amz-Target=RekognitionService.ListUsers'] as const
}

export function getXAmzTargetRekognitionServicePutProjectPolicyKey() {
  return ['#X-Amz-Target=RekognitionService.PutProjectPolicy'] as const
}

export function getXAmzTargetRekognitionServiceRecognizeCelebritiesKey() {
  return ['#X-Amz-Target=RekognitionService.RecognizeCelebrities'] as const
}

export function getXAmzTargetRekognitionServiceSearchFacesKey() {
  return ['#X-Amz-Target=RekognitionService.SearchFaces'] as const
}

export function getXAmzTargetRekognitionServiceSearchFacesByImageKey() {
  return ['#X-Amz-Target=RekognitionService.SearchFacesByImage'] as const
}

export function getXAmzTargetRekognitionServiceSearchUsersKey() {
  return ['#X-Amz-Target=RekognitionService.SearchUsers'] as const
}

export function getXAmzTargetRekognitionServiceSearchUsersByImageKey() {
  return ['#X-Amz-Target=RekognitionService.SearchUsersByImage'] as const
}

export function getXAmzTargetRekognitionServiceStartCelebrityRecognitionKey() {
  return ['#X-Amz-Target=RekognitionService.StartCelebrityRecognition'] as const
}

export function getXAmzTargetRekognitionServiceStartContentModerationKey() {
  return ['#X-Amz-Target=RekognitionService.StartContentModeration'] as const
}

export function getXAmzTargetRekognitionServiceStartFaceDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.StartFaceDetection'] as const
}

export function getXAmzTargetRekognitionServiceStartFaceSearchKey() {
  return ['#X-Amz-Target=RekognitionService.StartFaceSearch'] as const
}

export function getXAmzTargetRekognitionServiceStartLabelDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.StartLabelDetection'] as const
}

export function getXAmzTargetRekognitionServiceStartPersonTrackingKey() {
  return ['#X-Amz-Target=RekognitionService.StartPersonTracking'] as const
}

export function getXAmzTargetRekognitionServiceStartProjectVersionKey() {
  return ['#X-Amz-Target=RekognitionService.StartProjectVersion'] as const
}

export function getXAmzTargetRekognitionServiceStartSegmentDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.StartSegmentDetection'] as const
}

export function getXAmzTargetRekognitionServiceStartStreamProcessorKey() {
  return ['#X-Amz-Target=RekognitionService.StartStreamProcessor'] as const
}

export function getXAmzTargetRekognitionServiceStartTextDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.StartTextDetection'] as const
}

export function getXAmzTargetRekognitionServiceStopProjectVersionKey() {
  return ['#X-Amz-Target=RekognitionService.StopProjectVersion'] as const
}

export function getXAmzTargetRekognitionServiceStopStreamProcessorKey() {
  return ['#X-Amz-Target=RekognitionService.StopStreamProcessor'] as const
}

export function getXAmzTargetRekognitionServiceTagResourceKey() {
  return ['#X-Amz-Target=RekognitionService.TagResource'] as const
}

export function getXAmzTargetRekognitionServiceUntagResourceKey() {
  return ['#X-Amz-Target=RekognitionService.UntagResource'] as const
}

export function getXAmzTargetRekognitionServiceUpdateDatasetEntriesKey() {
  return ['#X-Amz-Target=RekognitionService.UpdateDatasetEntries'] as const
}

export function getXAmzTargetRekognitionServiceUpdateStreamProcessorKey() {
  return ['#X-Amz-Target=RekognitionService.UpdateStreamProcessor'] as const
}

export function getPostXAmzTargetRekognitionServiceAssociateFacesMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.AssociateFaces',
    '/#X-Amz-Target=RekognitionService.AssociateFaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceAssociateFacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceAssociateFacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.AssociateFaces'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceAssociateFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceAssociateFacesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceCompareFacesMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.CompareFaces',
    '/#X-Amz-Target=RekognitionService.CompareFaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceCompareFacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceCompareFacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.CompareFaces'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceCompareFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceCompareFacesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceCopyProjectVersionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.CopyProjectVersion',
    '/#X-Amz-Target=RekognitionService.CopyProjectVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceCopyProjectVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceCopyProjectVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.CopyProjectVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceCopyProjectVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceCopyProjectVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceCreateCollectionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateCollection',
    '/#X-Amz-Target=RekognitionService.CreateCollection',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceCreateCollectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceCreateCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.CreateCollection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceCreateCollection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceCreateCollectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceCreateDatasetMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateDataset',
    '/#X-Amz-Target=RekognitionService.CreateDataset',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceCreateDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceCreateDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.CreateDataset'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceCreateDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceCreateDatasetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceCreateFaceLivenessSessionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateFaceLivenessSession',
    '/#X-Amz-Target=RekognitionService.CreateFaceLivenessSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceCreateFaceLivenessSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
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
          (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceCreateFaceLivenessSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.CreateFaceLivenessSession'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceCreateFaceLivenessSession<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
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
                (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceCreateFaceLivenessSessionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceCreateProjectMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateProject',
    '/#X-Amz-Target=RekognitionService.CreateProject',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceCreateProjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceCreateProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.CreateProject'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceCreateProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceCreateProjectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceCreateProjectVersionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateProjectVersion',
    '/#X-Amz-Target=RekognitionService.CreateProjectVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceCreateProjectVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceCreateProjectVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.CreateProjectVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceCreateProjectVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceCreateProjectVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceCreateStreamProcessorMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateStreamProcessor',
    '/#X-Amz-Target=RekognitionService.CreateStreamProcessor',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceCreateStreamProcessorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceCreateStreamProcessorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.CreateStreamProcessor'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceCreateStreamProcessor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceCreateStreamProcessorMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceCreateUserMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateUser',
    '/#X-Amz-Target=RekognitionService.CreateUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceCreateUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceCreateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.CreateUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceCreateUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDeleteCollectionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteCollection',
    '/#X-Amz-Target=RekognitionService.DeleteCollection',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDeleteCollectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDeleteCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.DeleteCollection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDeleteCollection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDeleteCollectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDeleteDatasetMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteDataset',
    '/#X-Amz-Target=RekognitionService.DeleteDataset',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDeleteDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDeleteDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.DeleteDataset'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDeleteDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDeleteDatasetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDeleteFacesMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteFaces',
    '/#X-Amz-Target=RekognitionService.DeleteFaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDeleteFacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDeleteFacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.DeleteFaces'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDeleteFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDeleteFacesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDeleteProjectMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteProject',
    '/#X-Amz-Target=RekognitionService.DeleteProject',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDeleteProjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDeleteProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.DeleteProject'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDeleteProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDeleteProjectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDeleteProjectPolicyMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteProjectPolicy',
    '/#X-Amz-Target=RekognitionService.DeleteProjectPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDeleteProjectPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDeleteProjectPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.DeleteProjectPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDeleteProjectPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDeleteProjectPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDeleteProjectVersionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteProjectVersion',
    '/#X-Amz-Target=RekognitionService.DeleteProjectVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDeleteProjectVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDeleteProjectVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.DeleteProjectVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDeleteProjectVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDeleteProjectVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDeleteStreamProcessorMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteStreamProcessor',
    '/#X-Amz-Target=RekognitionService.DeleteStreamProcessor',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDeleteStreamProcessorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDeleteStreamProcessorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.DeleteStreamProcessor'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDeleteStreamProcessor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceDeleteStreamProcessorMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDeleteUserMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteUser',
    '/#X-Amz-Target=RekognitionService.DeleteUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDeleteUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDeleteUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.DeleteUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDeleteUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDescribeCollectionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DescribeCollection',
    '/#X-Amz-Target=RekognitionService.DescribeCollection',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDescribeCollectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDescribeCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.DescribeCollection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDescribeCollection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDescribeCollectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDescribeDatasetMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DescribeDataset',
    '/#X-Amz-Target=RekognitionService.DescribeDataset',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDescribeDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDescribeDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.DescribeDataset'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDescribeDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDescribeDatasetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDescribeProjectVersionsMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DescribeProjectVersions',
    '/#X-Amz-Target=RekognitionService.DescribeProjectVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDescribeProjectVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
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
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDescribeProjectVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.DescribeProjectVersions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDescribeProjectVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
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
                (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceDescribeProjectVersionsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDescribeProjectsMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DescribeProjects',
    '/#X-Amz-Target=RekognitionService.DescribeProjects',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDescribeProjectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDescribeProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.DescribeProjects'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDescribeProjects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDescribeProjectsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDescribeStreamProcessorMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DescribeStreamProcessor',
    '/#X-Amz-Target=RekognitionService.DescribeStreamProcessor',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDescribeStreamProcessorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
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
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDescribeStreamProcessorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.DescribeStreamProcessor'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDescribeStreamProcessor<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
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
                (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceDescribeStreamProcessorMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDetectCustomLabelsMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DetectCustomLabels',
    '/#X-Amz-Target=RekognitionService.DetectCustomLabels',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDetectCustomLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDetectCustomLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.DetectCustomLabels'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDetectCustomLabels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDetectCustomLabelsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDetectFacesMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DetectFaces',
    '/#X-Amz-Target=RekognitionService.DetectFaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDetectFacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDetectFacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.DetectFaces'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDetectFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDetectFacesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDetectLabelsMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DetectLabels',
    '/#X-Amz-Target=RekognitionService.DetectLabels',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDetectLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDetectLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.DetectLabels'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDetectLabels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDetectLabelsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDetectModerationLabelsMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DetectModerationLabels',
    '/#X-Amz-Target=RekognitionService.DetectModerationLabels',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDetectModerationLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDetectModerationLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.DetectModerationLabels'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDetectModerationLabels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceDetectModerationLabelsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDetectProtectiveEquipmentMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DetectProtectiveEquipment',
    '/#X-Amz-Target=RekognitionService.DetectProtectiveEquipment',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDetectProtectiveEquipmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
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
          (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDetectProtectiveEquipmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.DetectProtectiveEquipment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDetectProtectiveEquipment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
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
                (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceDetectProtectiveEquipmentMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDetectTextMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DetectText',
    '/#X-Amz-Target=RekognitionService.DetectText',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDetectTextMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDetectTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.DetectText'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDetectText<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDetectTextMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDisassociateFacesMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DisassociateFaces',
    '/#X-Amz-Target=RekognitionService.DisassociateFaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDisassociateFacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDisassociateFacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.DisassociateFaces'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDisassociateFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceDisassociateFacesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceDistributeDatasetEntriesMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.DistributeDatasetEntries',
    '/#X-Amz-Target=RekognitionService.DistributeDatasetEntries',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceDistributeDatasetEntriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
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
          (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceDistributeDatasetEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.DistributeDatasetEntries'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceDistributeDatasetEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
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
                (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceDistributeDatasetEntriesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceGetCelebrityInfoMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetCelebrityInfo',
    '/#X-Amz-Target=RekognitionService.GetCelebrityInfo',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceGetCelebrityInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceGetCelebrityInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.GetCelebrityInfo'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceGetCelebrityInfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceGetCelebrityInfoMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceGetCelebrityRecognitionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetCelebrityRecognition',
    '/#X-Amz-Target=RekognitionService.GetCelebrityRecognition',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceGetCelebrityRecognitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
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
          (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceGetCelebrityRecognitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.GetCelebrityRecognition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceGetCelebrityRecognition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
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
                (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceGetCelebrityRecognitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceGetContentModerationMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetContentModeration',
    '/#X-Amz-Target=RekognitionService.GetContentModeration',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceGetContentModerationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceGetContentModerationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.GetContentModeration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceGetContentModeration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceGetContentModerationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceGetFaceDetectionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetFaceDetection',
    '/#X-Amz-Target=RekognitionService.GetFaceDetection',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceGetFaceDetectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceGetFaceDetectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.GetFaceDetection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceGetFaceDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceGetFaceDetectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceGetFaceLivenessSessionResultsMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults',
    '/#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceGetFaceLivenessSessionResultsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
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
          (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceGetFaceLivenessSessionResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceGetFaceLivenessSessionResults<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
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
                (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceGetFaceLivenessSessionResultsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceGetFaceSearchMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetFaceSearch',
    '/#X-Amz-Target=RekognitionService.GetFaceSearch',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceGetFaceSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceGetFaceSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.GetFaceSearch'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceGetFaceSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceGetFaceSearchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceGetLabelDetectionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetLabelDetection',
    '/#X-Amz-Target=RekognitionService.GetLabelDetection',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceGetLabelDetectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceGetLabelDetectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.GetLabelDetection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceGetLabelDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceGetLabelDetectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceGetPersonTrackingMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetPersonTracking',
    '/#X-Amz-Target=RekognitionService.GetPersonTracking',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceGetPersonTrackingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceGetPersonTrackingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.GetPersonTracking'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceGetPersonTracking<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceGetPersonTrackingMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceGetSegmentDetectionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetSegmentDetection',
    '/#X-Amz-Target=RekognitionService.GetSegmentDetection',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceGetSegmentDetectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceGetSegmentDetectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.GetSegmentDetection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceGetSegmentDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceGetSegmentDetectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceGetTextDetectionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetTextDetection',
    '/#X-Amz-Target=RekognitionService.GetTextDetection',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceGetTextDetectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceGetTextDetectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.GetTextDetection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceGetTextDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceGetTextDetectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceIndexFacesMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.IndexFaces',
    '/#X-Amz-Target=RekognitionService.IndexFaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceIndexFacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceIndexFacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.IndexFaces'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceIndexFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceIndexFacesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceListCollectionsMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListCollections',
    '/#X-Amz-Target=RekognitionService.ListCollections',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceListCollectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceListCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.ListCollections'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceListCollections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceListCollectionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceListDatasetEntriesMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListDatasetEntries',
    '/#X-Amz-Target=RekognitionService.ListDatasetEntries',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceListDatasetEntriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceListDatasetEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.ListDatasetEntries'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceListDatasetEntries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceListDatasetEntriesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceListDatasetLabelsMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListDatasetLabels',
    '/#X-Amz-Target=RekognitionService.ListDatasetLabels',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceListDatasetLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceListDatasetLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.ListDatasetLabels'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceListDatasetLabels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceListDatasetLabelsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceListFacesMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListFaces',
    '/#X-Amz-Target=RekognitionService.ListFaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceListFacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceListFacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.ListFaces'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceListFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceListFacesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceListProjectPoliciesMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListProjectPolicies',
    '/#X-Amz-Target=RekognitionService.ListProjectPolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceListProjectPoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceListProjectPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.ListProjectPolicies'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceListProjectPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceListProjectPoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceListStreamProcessorsMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListStreamProcessors',
    '/#X-Amz-Target=RekognitionService.ListStreamProcessors',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceListStreamProcessorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceListStreamProcessorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.ListStreamProcessors'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceListStreamProcessors<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceListStreamProcessorsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListTagsForResource',
    '/#X-Amz-Target=RekognitionService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceListTagsForResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceListUsersMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListUsers',
    '/#X-Amz-Target=RekognitionService.ListUsers',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceListUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceListUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.ListUsers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceListUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceListUsersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServicePutProjectPolicyMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.PutProjectPolicy',
    '/#X-Amz-Target=RekognitionService.PutProjectPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServicePutProjectPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServicePutProjectPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.PutProjectPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServicePutProjectPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServicePutProjectPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceRecognizeCelebritiesMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.RecognizeCelebrities',
    '/#X-Amz-Target=RekognitionService.RecognizeCelebrities',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceRecognizeCelebritiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceRecognizeCelebritiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.RecognizeCelebrities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceRecognizeCelebrities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceRecognizeCelebritiesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceSearchFacesMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.SearchFaces',
    '/#X-Amz-Target=RekognitionService.SearchFaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceSearchFacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceSearchFacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.SearchFaces'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceSearchFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceSearchFacesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceSearchFacesByImageMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.SearchFacesByImage',
    '/#X-Amz-Target=RekognitionService.SearchFacesByImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceSearchFacesByImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceSearchFacesByImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.SearchFacesByImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceSearchFacesByImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceSearchFacesByImageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceSearchUsersMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.SearchUsers',
    '/#X-Amz-Target=RekognitionService.SearchUsers',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceSearchUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceSearchUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.SearchUsers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceSearchUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceSearchUsersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceSearchUsersByImageMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.SearchUsersByImage',
    '/#X-Amz-Target=RekognitionService.SearchUsersByImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceSearchUsersByImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceSearchUsersByImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.SearchUsersByImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceSearchUsersByImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceSearchUsersByImageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceStartCelebrityRecognitionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartCelebrityRecognition',
    '/#X-Amz-Target=RekognitionService.StartCelebrityRecognition',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceStartCelebrityRecognitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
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
          (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceStartCelebrityRecognitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.StartCelebrityRecognition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceStartCelebrityRecognition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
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
                (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceStartCelebrityRecognitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceStartContentModerationMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartContentModeration',
    '/#X-Amz-Target=RekognitionService.StartContentModeration',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceStartContentModerationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceStartContentModerationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.StartContentModeration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceStartContentModeration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceStartContentModerationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceStartFaceDetectionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartFaceDetection',
    '/#X-Amz-Target=RekognitionService.StartFaceDetection',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceStartFaceDetectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceStartFaceDetectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.StartFaceDetection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceStartFaceDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceStartFaceDetectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceStartFaceSearchMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartFaceSearch',
    '/#X-Amz-Target=RekognitionService.StartFaceSearch',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceStartFaceSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceStartFaceSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.StartFaceSearch'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceStartFaceSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceStartFaceSearchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceStartLabelDetectionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartLabelDetection',
    '/#X-Amz-Target=RekognitionService.StartLabelDetection',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceStartLabelDetectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceStartLabelDetectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.StartLabelDetection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceStartLabelDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceStartLabelDetectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceStartPersonTrackingMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartPersonTracking',
    '/#X-Amz-Target=RekognitionService.StartPersonTracking',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceStartPersonTrackingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceStartPersonTrackingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.StartPersonTracking'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceStartPersonTracking<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceStartPersonTrackingMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceStartProjectVersionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartProjectVersion',
    '/#X-Amz-Target=RekognitionService.StartProjectVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceStartProjectVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceStartProjectVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.StartProjectVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceStartProjectVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceStartProjectVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceStartSegmentDetectionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartSegmentDetection',
    '/#X-Amz-Target=RekognitionService.StartSegmentDetection',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceStartSegmentDetectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceStartSegmentDetectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.StartSegmentDetection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceStartSegmentDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceStartSegmentDetectionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceStartStreamProcessorMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartStreamProcessor',
    '/#X-Amz-Target=RekognitionService.StartStreamProcessor',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceStartStreamProcessorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceStartStreamProcessorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.StartStreamProcessor'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceStartStreamProcessor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceStartStreamProcessorMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceStartTextDetectionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartTextDetection',
    '/#X-Amz-Target=RekognitionService.StartTextDetection',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceStartTextDetectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceStartTextDetectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.StartTextDetection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceStartTextDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceStartTextDetectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceStopProjectVersionMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.StopProjectVersion',
    '/#X-Amz-Target=RekognitionService.StopProjectVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceStopProjectVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceStopProjectVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.StopProjectVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceStopProjectVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceStopProjectVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceStopStreamProcessorMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.StopStreamProcessor',
    '/#X-Amz-Target=RekognitionService.StopStreamProcessor',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceStopStreamProcessorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceStopStreamProcessorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.StopStreamProcessor'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceStopStreamProcessor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceStopStreamProcessorMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.TagResource',
    '/#X-Amz-Target=RekognitionService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceTagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.UntagResource',
    '/#X-Amz-Target=RekognitionService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RekognitionService.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceUntagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceUpdateDatasetEntriesMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.UpdateDatasetEntries',
    '/#X-Amz-Target=RekognitionService.UpdateDatasetEntries',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceUpdateDatasetEntriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceUpdateDatasetEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.UpdateDatasetEntries'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceUpdateDatasetEntries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetRekognitionServiceUpdateDatasetEntriesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetRekognitionServiceUpdateStreamProcessorMutationKey() {
  return [
    '#X-Amz-Target=RekognitionService.UpdateStreamProcessor',
    '/#X-Amz-Target=RekognitionService.UpdateStreamProcessor',
    'POST',
  ] as const
}

export function getPostXAmzTargetRekognitionServiceUpdateStreamProcessorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRekognitionServiceUpdateStreamProcessorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=RekognitionService.UpdateStreamProcessor'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRekognitionServiceUpdateStreamProcessor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetRekognitionServiceUpdateStreamProcessorMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
