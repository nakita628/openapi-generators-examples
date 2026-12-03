import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiVersionKey() {
  return ['api', '/api/version'] as const
}

export function useGetApiVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.api.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.api.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiJobsKey() {
  return ['api', '/api/jobs'] as const
}

export function useGetApiJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiJobsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiJobsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiJobsKey() {
  return ['api', '/api/jobs', 'POST'] as const
}

export function usePostApiJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.jobs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.jobs.post>[0]
      options?: Parameters<typeof client.api.jobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.jobs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.jobs.post>[0]
        options?: Parameters<typeof client.api.jobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.jobs.post>[0]
            options?: Parameters<typeof client.api.jobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiJobsSubmissionIdKey(params: Parameters<typeof client.api.jobs>[0]) {
  return ['api', '/api/jobs/{submission_id}', params] as const
}

export function useGetApiJobsSubmissionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJobsSubmissionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJobsSubmissionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJobsSubmissionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiJobsSubmissionIdKey() {
  return ['api', '/api/jobs/{submission_id}', 'DELETE'] as const
}

export function useDeleteApiJobsSubmissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiJobsSubmissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.jobs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiJobsSubmissionIdStopKey() {
  return ['api', '/api/jobs/{submission_id}/stop', 'POST'] as const
}

export function usePostApiJobsSubmissionIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.jobs>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.jobs>['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiJobsSubmissionIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.jobs>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.jobs>['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.jobs>['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.jobs>['stop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.jobs(params).stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiJobsSubmissionIdLogsKey(params: Parameters<typeof client.api.jobs>[0]) {
  return ['api', '/api/jobs/{submission_id}/logs', params] as const
}

export function useGetApiJobsSubmissionIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.jobs>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJobsSubmissionIdLogsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jobs(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJobsSubmissionIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.jobs>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJobsSubmissionIdLogsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jobs(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiJobsSubmissionIdLogsTailKey(
  params: Parameters<typeof client.api.jobs>[0],
) {
  return ['api', '/api/jobs/{submission_id}/logs/tail', params] as const
}

export function useGetApiJobsSubmissionIdLogsTail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJobsSubmissionIdLogsTailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jobs(params).logs.tail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJobsSubmissionIdLogsTail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJobsSubmissionIdLogsTailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.jobs(params).logs.tail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
