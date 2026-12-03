import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlKey() {
  return ['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl'] as const
}

export function getXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsKey() {
  return ['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls'] as const
}

export function getXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionKey() {
  return ['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion'] as const
}

export function getPostXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl',
    '/#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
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
          (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControl<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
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
                (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls',
    '/#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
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
          (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControls<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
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
                (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion',
    '/#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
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
          (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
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
                (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
