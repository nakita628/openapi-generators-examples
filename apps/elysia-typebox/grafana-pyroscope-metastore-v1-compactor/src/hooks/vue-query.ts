import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getMetastoreV1CompactionServiceKey() {
  return ['metastore.v1.CompactionService'] as const
}

export function getPostMetastoreV1CompactionServiceDeleteDatasetsMutationKey() {
  return [
    'metastore.v1.CompactionService',
    '/metastore.v1.CompactionService/DeleteDatasets',
    'POST',
  ] as const
}

export function getPostMetastoreV1CompactionServiceDeleteDatasetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']
      >[0]
      options: Parameters<
        (typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetastoreV1CompactionServiceDeleteDatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['metastore.v1.CompactionService'].DeleteDatasets.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMetastoreV1CompactionServiceDeleteDatasets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']>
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
              ReturnType<
                (typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']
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
  const mutationDefaults = getPostMetastoreV1CompactionServiceDeleteDatasetsMutationOptions<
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

export function getPostMetastoreV1CompactionServiceListCompactionJobsMutationKey() {
  return [
    'metastore.v1.CompactionService',
    '/metastore.v1.CompactionService/ListCompactionJobs',
    'POST',
  ] as const
}

export function getPostMetastoreV1CompactionServiceListCompactionJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetastoreV1CompactionServiceListCompactionJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'metastore.v1.CompactionService'
      ].ListCompactionJobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetastoreV1CompactionServiceListCompactionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']>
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
              ReturnType<
                (typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']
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
  const mutationDefaults = getPostMetastoreV1CompactionServiceListCompactionJobsMutationOptions<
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

export function getPostMetastoreV1CompactionServicePollCompactionJobsMutationKey() {
  return [
    'metastore.v1.CompactionService',
    '/metastore.v1.CompactionService/PollCompactionJobs',
    'POST',
  ] as const
}

export function getPostMetastoreV1CompactionServicePollCompactionJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetastoreV1CompactionServicePollCompactionJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'metastore.v1.CompactionService'
      ].PollCompactionJobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetastoreV1CompactionServicePollCompactionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']>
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
              ReturnType<
                (typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']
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
  const mutationDefaults = getPostMetastoreV1CompactionServicePollCompactionJobsMutationOptions<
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
