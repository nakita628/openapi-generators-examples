import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMetastoreV1CompactionServiceKey() {
  return ['metastore.v1.CompactionService'] as const
}

export function getPostMetastoreV1CompactionServiceDeleteDatasetsKey() {
  return [
    'metastore.v1.CompactionService',
    '/metastore.v1.CompactionService/DeleteDatasets',
    'POST',
  ] as const
}

export function usePostMetastoreV1CompactionServiceDeleteDatasets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']
      >[0]
      options: Parameters<
        (typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetastoreV1CompactionServiceDeleteDatasetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']
        >[0]
        options: Parameters<
          (typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']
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
              (typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.CompactionService']['DeleteDatasets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['metastore.v1.CompactionService'].DeleteDatasets.post(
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

export function getPostMetastoreV1CompactionServiceListCompactionJobsKey() {
  return [
    'metastore.v1.CompactionService',
    '/metastore.v1.CompactionService/ListCompactionJobs',
    'POST',
  ] as const
}

export function usePostMetastoreV1CompactionServiceListCompactionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetastoreV1CompactionServiceListCompactionJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']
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
              (typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.CompactionService']['ListCompactionJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'metastore.v1.CompactionService'
        ].ListCompactionJobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetastoreV1CompactionServicePollCompactionJobsKey() {
  return [
    'metastore.v1.CompactionService',
    '/metastore.v1.CompactionService/PollCompactionJobs',
    'POST',
  ] as const
}

export function usePostMetastoreV1CompactionServicePollCompactionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetastoreV1CompactionServicePollCompactionJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']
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
              (typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.CompactionService']['PollCompactionJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'metastore.v1.CompactionService'
        ].PollCompactionJobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
