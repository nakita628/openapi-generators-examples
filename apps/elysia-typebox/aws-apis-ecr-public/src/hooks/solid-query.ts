import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityKey() {
  return ['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability'] as const
}

export function getXAmzTargetSpencerFrontendServiceBatchDeleteImageKey() {
  return ['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage'] as const
}

export function getXAmzTargetSpencerFrontendServiceCompleteLayerUploadKey() {
  return ['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload'] as const
}

export function getXAmzTargetSpencerFrontendServiceCreateRepositoryKey() {
  return ['#X-Amz-Target=SpencerFrontendService.CreateRepository'] as const
}

export function getXAmzTargetSpencerFrontendServiceDeleteRepositoryKey() {
  return ['#X-Amz-Target=SpencerFrontendService.DeleteRepository'] as const
}

export function getXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyKey() {
  return ['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy'] as const
}

export function getXAmzTargetSpencerFrontendServiceDescribeImageTagsKey() {
  return ['#X-Amz-Target=SpencerFrontendService.DescribeImageTags'] as const
}

export function getXAmzTargetSpencerFrontendServiceDescribeImagesKey() {
  return ['#X-Amz-Target=SpencerFrontendService.DescribeImages'] as const
}

export function getXAmzTargetSpencerFrontendServiceDescribeRegistriesKey() {
  return ['#X-Amz-Target=SpencerFrontendService.DescribeRegistries'] as const
}

export function getXAmzTargetSpencerFrontendServiceDescribeRepositoriesKey() {
  return ['#X-Amz-Target=SpencerFrontendService.DescribeRepositories'] as const
}

export function getXAmzTargetSpencerFrontendServiceGetAuthorizationTokenKey() {
  return ['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken'] as const
}

export function getXAmzTargetSpencerFrontendServiceGetRegistryCatalogDataKey() {
  return ['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData'] as const
}

export function getXAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataKey() {
  return ['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData'] as const
}

export function getXAmzTargetSpencerFrontendServiceGetRepositoryPolicyKey() {
  return ['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy'] as const
}

export function getXAmzTargetSpencerFrontendServiceInitiateLayerUploadKey() {
  return ['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload'] as const
}

export function getXAmzTargetSpencerFrontendServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=SpencerFrontendService.ListTagsForResource'] as const
}

export function getXAmzTargetSpencerFrontendServicePutImageKey() {
  return ['#X-Amz-Target=SpencerFrontendService.PutImage'] as const
}

export function getXAmzTargetSpencerFrontendServicePutRegistryCatalogDataKey() {
  return ['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData'] as const
}

export function getXAmzTargetSpencerFrontendServicePutRepositoryCatalogDataKey() {
  return ['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData'] as const
}

export function getXAmzTargetSpencerFrontendServiceSetRepositoryPolicyKey() {
  return ['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy'] as const
}

export function getXAmzTargetSpencerFrontendServiceTagResourceKey() {
  return ['#X-Amz-Target=SpencerFrontendService.TagResource'] as const
}

export function getXAmzTargetSpencerFrontendServiceUntagResourceKey() {
  return ['#X-Amz-Target=SpencerFrontendService.UntagResource'] as const
}

export function getXAmzTargetSpencerFrontendServiceUploadLayerPartKey() {
  return ['#X-Amz-Target=SpencerFrontendService.UploadLayerPart'] as const
}

export function getPostXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability',
    '/#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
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
          (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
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
                (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceBatchDeleteImageMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.BatchDeleteImage',
    '/#X-Amz-Target=SpencerFrontendService.BatchDeleteImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceBatchDeleteImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceBatchDeleteImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.BatchDeleteImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceBatchDeleteImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSpencerFrontendServiceBatchDeleteImageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceCompleteLayerUploadMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload',
    '/#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceCompleteLayerUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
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
          (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceCompleteLayerUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceCompleteLayerUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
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
                (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServiceCompleteLayerUploadMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceCreateRepositoryMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.CreateRepository',
    '/#X-Amz-Target=SpencerFrontendService.CreateRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceCreateRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceCreateRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.CreateRepository'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceCreateRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSpencerFrontendServiceCreateRepositoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceDeleteRepositoryMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.DeleteRepository',
    '/#X-Amz-Target=SpencerFrontendService.DeleteRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceDeleteRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceDeleteRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.DeleteRepository'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceDeleteRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSpencerFrontendServiceDeleteRepositoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy',
    '/#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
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
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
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
                (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceDescribeImageTagsMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.DescribeImageTags',
    '/#X-Amz-Target=SpencerFrontendService.DescribeImageTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceDescribeImageTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceDescribeImageTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.DescribeImageTags'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceDescribeImageTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServiceDescribeImageTagsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceDescribeImagesMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.DescribeImages',
    '/#X-Amz-Target=SpencerFrontendService.DescribeImages',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceDescribeImagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceDescribeImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.DescribeImages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceDescribeImages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSpencerFrontendServiceDescribeImagesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceDescribeRegistriesMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.DescribeRegistries',
    '/#X-Amz-Target=SpencerFrontendService.DescribeRegistries',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceDescribeRegistriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceDescribeRegistriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.DescribeRegistries'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceDescribeRegistries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServiceDescribeRegistriesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceDescribeRepositoriesMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.DescribeRepositories',
    '/#X-Amz-Target=SpencerFrontendService.DescribeRepositories',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceDescribeRepositoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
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
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceDescribeRepositoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.DescribeRepositories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceDescribeRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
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
                (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServiceDescribeRepositoriesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceGetAuthorizationTokenMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken',
    '/#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceGetAuthorizationTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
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
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceGetAuthorizationTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceGetAuthorizationToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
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
                (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServiceGetAuthorizationTokenMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceGetRegistryCatalogDataMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData',
    '/#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceGetRegistryCatalogDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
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
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceGetRegistryCatalogDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceGetRegistryCatalogData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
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
                (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServiceGetRegistryCatalogDataMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData',
    '/#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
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
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceGetRepositoryCatalogData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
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
                (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceGetRepositoryPolicyMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy',
    '/#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceGetRepositoryPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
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
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceGetRepositoryPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceGetRepositoryPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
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
                (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServiceGetRepositoryPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceInitiateLayerUploadMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload',
    '/#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceInitiateLayerUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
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
          (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceInitiateLayerUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceInitiateLayerUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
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
                (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServiceInitiateLayerUploadMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.ListTagsForResource',
    '/#X-Amz-Target=SpencerFrontendService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServiceListTagsForResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServicePutImageMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.PutImage',
    '/#X-Amz-Target=SpencerFrontendService.PutImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServicePutImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServicePutImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SpencerFrontendService.PutImage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServicePutImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSpencerFrontendServicePutImageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServicePutRegistryCatalogDataMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData',
    '/#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServicePutRegistryCatalogDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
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
          (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServicePutRegistryCatalogDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServicePutRegistryCatalogData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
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
                (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServicePutRegistryCatalogDataMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServicePutRepositoryCatalogDataMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData',
    '/#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServicePutRepositoryCatalogDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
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
          (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServicePutRepositoryCatalogDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServicePutRepositoryCatalogData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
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
                (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServicePutRepositoryCatalogDataMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceSetRepositoryPolicyMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy',
    '/#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceSetRepositoryPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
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
          (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceSetRepositoryPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceSetRepositoryPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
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
                (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetSpencerFrontendServiceSetRepositoryPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.TagResource',
    '/#X-Amz-Target=SpencerFrontendService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SpencerFrontendService.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSpencerFrontendServiceTagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.UntagResource',
    '/#X-Amz-Target=SpencerFrontendService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSpencerFrontendServiceUntagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSpencerFrontendServiceUploadLayerPartMutationKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.UploadLayerPart',
    '/#X-Amz-Target=SpencerFrontendService.UploadLayerPart',
    'POST',
  ] as const
}

export function getPostXAmzTargetSpencerFrontendServiceUploadLayerPartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSpencerFrontendServiceUploadLayerPartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SpencerFrontendService.UploadLayerPart'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSpencerFrontendServiceUploadLayerPart<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSpencerFrontendServiceUploadLayerPartMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
