import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetHealthLakeCreateFHIRDatastoreKey() {
  return ['#X-Amz-Target=HealthLake.CreateFHIRDatastore'] as const
}

export function getXAmzTargetHealthLakeDeleteFHIRDatastoreKey() {
  return ['#X-Amz-Target=HealthLake.DeleteFHIRDatastore'] as const
}

export function getXAmzTargetHealthLakeDescribeFHIRDatastoreKey() {
  return ['#X-Amz-Target=HealthLake.DescribeFHIRDatastore'] as const
}

export function getXAmzTargetHealthLakeDescribeFHIRExportJobKey() {
  return ['#X-Amz-Target=HealthLake.DescribeFHIRExportJob'] as const
}

export function getXAmzTargetHealthLakeDescribeFHIRImportJobKey() {
  return ['#X-Amz-Target=HealthLake.DescribeFHIRImportJob'] as const
}

export function getXAmzTargetHealthLakeListFHIRDatastoresKey() {
  return ['#X-Amz-Target=HealthLake.ListFHIRDatastores'] as const
}

export function getXAmzTargetHealthLakeListFHIRExportJobsKey() {
  return ['#X-Amz-Target=HealthLake.ListFHIRExportJobs'] as const
}

export function getXAmzTargetHealthLakeListFHIRImportJobsKey() {
  return ['#X-Amz-Target=HealthLake.ListFHIRImportJobs'] as const
}

export function getXAmzTargetHealthLakeListTagsForResourceKey() {
  return ['#X-Amz-Target=HealthLake.ListTagsForResource'] as const
}

export function getXAmzTargetHealthLakeStartFHIRExportJobKey() {
  return ['#X-Amz-Target=HealthLake.StartFHIRExportJob'] as const
}

export function getXAmzTargetHealthLakeStartFHIRImportJobKey() {
  return ['#X-Amz-Target=HealthLake.StartFHIRImportJob'] as const
}

export function getXAmzTargetHealthLakeTagResourceKey() {
  return ['#X-Amz-Target=HealthLake.TagResource'] as const
}

export function getXAmzTargetHealthLakeUntagResourceKey() {
  return ['#X-Amz-Target=HealthLake.UntagResource'] as const
}

export function getPostXAmzTargetHealthLakeCreateFHIRDatastoreKey() {
  return [
    '#X-Amz-Target=HealthLake.CreateFHIRDatastore',
    '/#X-Amz-Target=HealthLake.CreateFHIRDatastore',
    'POST',
  ] as const
}

export function usePostXAmzTargetHealthLakeCreateFHIRDatastore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetHealthLakeCreateFHIRDatastoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']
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
              (typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=HealthLake.CreateFHIRDatastore'].post(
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

export function getPostXAmzTargetHealthLakeDeleteFHIRDatastoreKey() {
  return [
    '#X-Amz-Target=HealthLake.DeleteFHIRDatastore',
    '/#X-Amz-Target=HealthLake.DeleteFHIRDatastore',
    'POST',
  ] as const
}

export function usePostXAmzTargetHealthLakeDeleteFHIRDatastore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetHealthLakeDeleteFHIRDatastoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']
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
              (typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=HealthLake.DeleteFHIRDatastore'].post(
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

export function getPostXAmzTargetHealthLakeDescribeFHIRDatastoreKey() {
  return [
    '#X-Amz-Target=HealthLake.DescribeFHIRDatastore',
    '/#X-Amz-Target=HealthLake.DescribeFHIRDatastore',
    'POST',
  ] as const
}

export function usePostXAmzTargetHealthLakeDescribeFHIRDatastore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetHealthLakeDescribeFHIRDatastoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']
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
              (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=HealthLake.DescribeFHIRDatastore'].post(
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

export function getPostXAmzTargetHealthLakeDescribeFHIRExportJobKey() {
  return [
    '#X-Amz-Target=HealthLake.DescribeFHIRExportJob',
    '/#X-Amz-Target=HealthLake.DescribeFHIRExportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetHealthLakeDescribeFHIRExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetHealthLakeDescribeFHIRExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']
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
              (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=HealthLake.DescribeFHIRExportJob'].post(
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

export function getPostXAmzTargetHealthLakeDescribeFHIRImportJobKey() {
  return [
    '#X-Amz-Target=HealthLake.DescribeFHIRImportJob',
    '/#X-Amz-Target=HealthLake.DescribeFHIRImportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetHealthLakeDescribeFHIRImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetHealthLakeDescribeFHIRImportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']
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
              (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=HealthLake.DescribeFHIRImportJob'].post(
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

export function getPostXAmzTargetHealthLakeListFHIRDatastoresKey() {
  return [
    '#X-Amz-Target=HealthLake.ListFHIRDatastores',
    '/#X-Amz-Target=HealthLake.ListFHIRDatastores',
    'POST',
  ] as const
}

export function usePostXAmzTargetHealthLakeListFHIRDatastores<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetHealthLakeListFHIRDatastoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']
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
              (typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=HealthLake.ListFHIRDatastores'].post(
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

export function getPostXAmzTargetHealthLakeListFHIRExportJobsKey() {
  return [
    '#X-Amz-Target=HealthLake.ListFHIRExportJobs',
    '/#X-Amz-Target=HealthLake.ListFHIRExportJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetHealthLakeListFHIRExportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetHealthLakeListFHIRExportJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']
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
              (typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=HealthLake.ListFHIRExportJobs'].post(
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

export function getPostXAmzTargetHealthLakeListFHIRImportJobsKey() {
  return [
    '#X-Amz-Target=HealthLake.ListFHIRImportJobs',
    '/#X-Amz-Target=HealthLake.ListFHIRImportJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetHealthLakeListFHIRImportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetHealthLakeListFHIRImportJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']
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
              (typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=HealthLake.ListFHIRImportJobs'].post(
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

export function getPostXAmzTargetHealthLakeListTagsForResourceKey() {
  return [
    '#X-Amz-Target=HealthLake.ListTagsForResource',
    '/#X-Amz-Target=HealthLake.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetHealthLakeListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetHealthLakeListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=HealthLake.ListTagsForResource'].post(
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

export function getPostXAmzTargetHealthLakeStartFHIRExportJobKey() {
  return [
    '#X-Amz-Target=HealthLake.StartFHIRExportJob',
    '/#X-Amz-Target=HealthLake.StartFHIRExportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetHealthLakeStartFHIRExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetHealthLakeStartFHIRExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']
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
              (typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=HealthLake.StartFHIRExportJob'].post(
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

export function getPostXAmzTargetHealthLakeStartFHIRImportJobKey() {
  return [
    '#X-Amz-Target=HealthLake.StartFHIRImportJob',
    '/#X-Amz-Target=HealthLake.StartFHIRImportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetHealthLakeStartFHIRImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetHealthLakeStartFHIRImportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']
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
              (typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=HealthLake.StartFHIRImportJob'].post(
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

export function getPostXAmzTargetHealthLakeTagResourceKey() {
  return [
    '#X-Amz-Target=HealthLake.TagResource',
    '/#X-Amz-Target=HealthLake.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetHealthLakeTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetHealthLakeTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=HealthLake.TagResource'].post(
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

export function getPostXAmzTargetHealthLakeUntagResourceKey() {
  return [
    '#X-Amz-Target=HealthLake.UntagResource',
    '/#X-Amz-Target=HealthLake.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetHealthLakeUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetHealthLakeUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=HealthLake.UntagResource'].post(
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
