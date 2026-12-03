import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlKey() {
  return [
    '#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl',
    '/#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControl<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsKey() {
  return [
    '#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls',
    '/#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControls<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionKey() {
  return [
    '#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion',
    '/#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
