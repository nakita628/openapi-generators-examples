import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921BatchCheckLayerAvailabilityKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImageKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImageKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfigurationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration',
  ] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUploadKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRuleKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepositoryKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicyKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRuleKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicyKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicyKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatusKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus',
  ] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindingsKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImagesKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRulesKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules',
  ] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistryKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositoriesKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationTokenKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayerKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreviewKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicyKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfigurationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration',
  ] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicyKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUploadKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921ListImagesKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResourceKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfigurationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration',
  ] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutabilityKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicyKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicyKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfigurationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
  ] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfigurationKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicyKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScanKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreviewKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921TagResourceKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921UntagResourceKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource'] as const
}

export function getXAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPartKey() {
  return ['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart'] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchCheckLayerAvailabilityMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchCheckLayerAvailabilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchCheckLayerAvailabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchCheckLayerAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchCheckLayerAvailabilityMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImageMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImageMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImageMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImageMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUploadMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUploadMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRuleMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRuleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepositoryMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepository<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepositoryMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicyMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRuleMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRuleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicyMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepository<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicyMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatusMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatusMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindingsMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindingsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImagesMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImagesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRulesMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRulesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistryMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistry<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistryMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositoriesMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositoriesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationTokenMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationTokenMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayerMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayerMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreviewMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreview<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreviewMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicyMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicyMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUploadMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUploadMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921ListImagesMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921ListImagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921ListImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921ListImages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921ListImagesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutabilityMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutabilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutability<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutabilityMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicyMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicyMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicyMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScanMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScanMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreviewMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreview<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreviewMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921TagResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921TagResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UntagResource']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921UntagResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPartMutationKey() {
  return [
    '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart',
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart']['post']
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
          (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPart<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart']['post']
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
                (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPartMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
