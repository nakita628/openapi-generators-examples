import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability',
    '/#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceBatchDeleteImageKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.BatchDeleteImage',
    '/#X-Amz-Target=SpencerFrontendService.BatchDeleteImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceBatchDeleteImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceBatchDeleteImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.BatchDeleteImage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.BatchDeleteImage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceCompleteLayerUploadKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload',
    '/#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceCompleteLayerUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceCompleteLayerUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceCreateRepositoryKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.CreateRepository',
    '/#X-Amz-Target=SpencerFrontendService.CreateRepository',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceCreateRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceCreateRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.CreateRepository']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.CreateRepository'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceDeleteRepositoryKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.DeleteRepository',
    '/#X-Amz-Target=SpencerFrontendService.DeleteRepository',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceDeleteRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceDeleteRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepository']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.DeleteRepository'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy',
    '/#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceDescribeImageTagsKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.DescribeImageTags',
    '/#X-Amz-Target=SpencerFrontendService.DescribeImageTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceDescribeImageTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceDescribeImageTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImageTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.DescribeImageTags'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceDescribeImagesKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.DescribeImages',
    '/#X-Amz-Target=SpencerFrontendService.DescribeImages',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceDescribeImages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceDescribeImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeImages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.DescribeImages'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceDescribeRegistriesKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.DescribeRegistries',
    '/#X-Amz-Target=SpencerFrontendService.DescribeRegistries',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceDescribeRegistries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceDescribeRegistriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRegistries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.DescribeRegistries'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceDescribeRepositoriesKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.DescribeRepositories',
    '/#X-Amz-Target=SpencerFrontendService.DescribeRepositories',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceDescribeRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceDescribeRepositoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.DescribeRepositories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.DescribeRepositories'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceGetAuthorizationTokenKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken',
    '/#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceGetAuthorizationToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceGetAuthorizationTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceGetRegistryCatalogDataKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData',
    '/#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceGetRegistryCatalogData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceGetRegistryCatalogDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData',
    '/#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceGetRepositoryCatalogData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceGetRepositoryPolicyKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy',
    '/#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceGetRepositoryPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceGetRepositoryPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceInitiateLayerUploadKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload',
    '/#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceInitiateLayerUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceInitiateLayerUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.ListTagsForResource',
    '/#X-Amz-Target=SpencerFrontendService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServicePutImageKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.PutImage',
    '/#X-Amz-Target=SpencerFrontendService.PutImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServicePutImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServicePutImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.PutImage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SpencerFrontendService.PutImage'].post(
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

export function getPostXAmzTargetSpencerFrontendServicePutRegistryCatalogDataKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData',
    '/#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServicePutRegistryCatalogData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServicePutRegistryCatalogDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServicePutRepositoryCatalogDataKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData',
    '/#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServicePutRepositoryCatalogData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServicePutRepositoryCatalogDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceSetRepositoryPolicyKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy',
    '/#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceSetRepositoryPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceSetRepositoryPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceTagResourceKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.TagResource',
    '/#X-Amz-Target=SpencerFrontendService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.UntagResource',
    '/#X-Amz-Target=SpencerFrontendService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSpencerFrontendServiceUploadLayerPartKey() {
  return [
    '#X-Amz-Target=SpencerFrontendService.UploadLayerPart',
    '/#X-Amz-Target=SpencerFrontendService.UploadLayerPart',
    'POST',
  ] as const
}

export function usePostXAmzTargetSpencerFrontendServiceUploadLayerPart<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSpencerFrontendServiceUploadLayerPartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']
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
              (typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SpencerFrontendService.UploadLayerPart']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SpencerFrontendService.UploadLayerPart'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
