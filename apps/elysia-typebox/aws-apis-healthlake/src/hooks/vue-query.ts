import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function getPostXAmzTargetHealthLakeCreateFHIRDatastoreMutationKey() {
  return [
    '#X-Amz-Target=HealthLake.CreateFHIRDatastore',
    '/#X-Amz-Target=HealthLake.CreateFHIRDatastore',
    'POST',
  ] as const
}

export function getPostXAmzTargetHealthLakeCreateFHIRDatastoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetHealthLakeCreateFHIRDatastoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=HealthLake.CreateFHIRDatastore'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetHealthLakeCreateFHIRDatastore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.CreateFHIRDatastore']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetHealthLakeCreateFHIRDatastoreMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXAmzTargetHealthLakeDeleteFHIRDatastoreMutationKey() {
  return [
    '#X-Amz-Target=HealthLake.DeleteFHIRDatastore',
    '/#X-Amz-Target=HealthLake.DeleteFHIRDatastore',
    'POST',
  ] as const
}

export function getPostXAmzTargetHealthLakeDeleteFHIRDatastoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetHealthLakeDeleteFHIRDatastoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=HealthLake.DeleteFHIRDatastore'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetHealthLakeDeleteFHIRDatastore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.DeleteFHIRDatastore']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetHealthLakeDeleteFHIRDatastoreMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXAmzTargetHealthLakeDescribeFHIRDatastoreMutationKey() {
  return [
    '#X-Amz-Target=HealthLake.DescribeFHIRDatastore',
    '/#X-Amz-Target=HealthLake.DescribeFHIRDatastore',
    'POST',
  ] as const
}

export function getPostXAmzTargetHealthLakeDescribeFHIRDatastoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetHealthLakeDescribeFHIRDatastoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=HealthLake.DescribeFHIRDatastore'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetHealthLakeDescribeFHIRDatastore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRDatastore']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetHealthLakeDescribeFHIRDatastoreMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXAmzTargetHealthLakeDescribeFHIRExportJobMutationKey() {
  return [
    '#X-Amz-Target=HealthLake.DescribeFHIRExportJob',
    '/#X-Amz-Target=HealthLake.DescribeFHIRExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetHealthLakeDescribeFHIRExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetHealthLakeDescribeFHIRExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=HealthLake.DescribeFHIRExportJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetHealthLakeDescribeFHIRExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRExportJob']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetHealthLakeDescribeFHIRExportJobMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXAmzTargetHealthLakeDescribeFHIRImportJobMutationKey() {
  return [
    '#X-Amz-Target=HealthLake.DescribeFHIRImportJob',
    '/#X-Amz-Target=HealthLake.DescribeFHIRImportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetHealthLakeDescribeFHIRImportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetHealthLakeDescribeFHIRImportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=HealthLake.DescribeFHIRImportJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetHealthLakeDescribeFHIRImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.DescribeFHIRImportJob']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetHealthLakeDescribeFHIRImportJobMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXAmzTargetHealthLakeListFHIRDatastoresMutationKey() {
  return [
    '#X-Amz-Target=HealthLake.ListFHIRDatastores',
    '/#X-Amz-Target=HealthLake.ListFHIRDatastores',
    'POST',
  ] as const
}

export function getPostXAmzTargetHealthLakeListFHIRDatastoresMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetHealthLakeListFHIRDatastoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=HealthLake.ListFHIRDatastores'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetHealthLakeListFHIRDatastores<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.ListFHIRDatastores']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetHealthLakeListFHIRDatastoresMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXAmzTargetHealthLakeListFHIRExportJobsMutationKey() {
  return [
    '#X-Amz-Target=HealthLake.ListFHIRExportJobs',
    '/#X-Amz-Target=HealthLake.ListFHIRExportJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetHealthLakeListFHIRExportJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetHealthLakeListFHIRExportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=HealthLake.ListFHIRExportJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetHealthLakeListFHIRExportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.ListFHIRExportJobs']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetHealthLakeListFHIRExportJobsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXAmzTargetHealthLakeListFHIRImportJobsMutationKey() {
  return [
    '#X-Amz-Target=HealthLake.ListFHIRImportJobs',
    '/#X-Amz-Target=HealthLake.ListFHIRImportJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetHealthLakeListFHIRImportJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetHealthLakeListFHIRImportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=HealthLake.ListFHIRImportJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetHealthLakeListFHIRImportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.ListFHIRImportJobs']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetHealthLakeListFHIRImportJobsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXAmzTargetHealthLakeListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=HealthLake.ListTagsForResource',
    '/#X-Amz-Target=HealthLake.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetHealthLakeListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetHealthLakeListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=HealthLake.ListTagsForResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetHealthLakeListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.ListTagsForResource']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetHealthLakeListTagsForResourceMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXAmzTargetHealthLakeStartFHIRExportJobMutationKey() {
  return [
    '#X-Amz-Target=HealthLake.StartFHIRExportJob',
    '/#X-Amz-Target=HealthLake.StartFHIRExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetHealthLakeStartFHIRExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetHealthLakeStartFHIRExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=HealthLake.StartFHIRExportJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetHealthLakeStartFHIRExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.StartFHIRExportJob']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetHealthLakeStartFHIRExportJobMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXAmzTargetHealthLakeStartFHIRImportJobMutationKey() {
  return [
    '#X-Amz-Target=HealthLake.StartFHIRImportJob',
    '/#X-Amz-Target=HealthLake.StartFHIRImportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetHealthLakeStartFHIRImportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetHealthLakeStartFHIRImportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=HealthLake.StartFHIRImportJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetHealthLakeStartFHIRImportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.StartFHIRImportJob']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetHealthLakeStartFHIRImportJobMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXAmzTargetHealthLakeTagResourceMutationKey() {
  return [
    '#X-Amz-Target=HealthLake.TagResource',
    '/#X-Amz-Target=HealthLake.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetHealthLakeTagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetHealthLakeTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=HealthLake.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetHealthLakeTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.TagResource']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetHealthLakeTagResourceMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXAmzTargetHealthLakeUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=HealthLake.UntagResource',
    '/#X-Amz-Target=HealthLake.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetHealthLakeUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetHealthLakeUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=HealthLake.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetHealthLakeUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=HealthLake.UntagResource']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetHealthLakeUntagResourceMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
