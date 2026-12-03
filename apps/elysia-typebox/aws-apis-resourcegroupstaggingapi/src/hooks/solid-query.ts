import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126GetResourcesKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126TagResourcesKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources'] as const
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationMutationKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation',
    'POST',
  ] as const
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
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
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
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
                (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryMutationKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary',
    'POST',
  ] as const
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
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
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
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
                (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126GetResourcesMutationKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126GetResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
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
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetResourceGroupsTaggingAPI20170126GetResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetResourceGroupsTaggingAPI20170126GetResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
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
                (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetResourceGroupsTaggingAPI20170126GetResourcesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysMutationKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys',
    'POST',
  ] as const
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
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
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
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
                (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesMutationKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues',
    'POST',
  ] as const
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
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
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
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
                (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationMutationKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation',
    'POST',
  ] as const
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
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
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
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
                (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126TagResourcesMutationKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126TagResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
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
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetResourceGroupsTaggingAPI20170126TagResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetResourceGroupsTaggingAPI20170126TagResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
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
                (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetResourceGroupsTaggingAPI20170126TagResourcesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesMutationKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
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
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetResourceGroupsTaggingAPI20170126UntagResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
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
                (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
