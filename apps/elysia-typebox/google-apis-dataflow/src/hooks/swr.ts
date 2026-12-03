import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1b3Key() {
  return ['v1b3'] as const
}

export function getPostV1b3ProjectsProjectIdWorkerMessagesKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/WorkerMessages', 'POST'] as const
}

export function usePostV1b3ProjectsProjectIdWorkerMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1b3ProjectsProjectIdWorkerMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .WorkerMessages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdJobsKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1b3', '/v1b3/projects/{projectId}/jobs', params, keyArgs] as const
}

export function useGetV1b3ProjectsProjectIdJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3.projects(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3.projects(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdJobsKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/jobs', 'POST'] as const
}

export function usePostV1b3ProjectsProjectIdJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1b3ProjectsProjectIdJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3.projects(params).jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdJobsJobIdKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1b3', '/v1b3/projects/{projectId}/jobs/{jobId}', params, params2, keyArgs] as const
}

export function useGetV1b3ProjectsProjectIdJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdJobsJobIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3.projects(params).jobs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdJobsJobIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3.projects(params).jobs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1b3ProjectsProjectIdJobsJobIdKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/jobs/{jobId}', 'PUT'] as const
}

export function usePutV1b3ProjectsProjectIdJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1b3ProjectsProjectIdJobsJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .jobs(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdJobsJobIdDebugGetConfigKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/jobs/{jobId}/debug/getConfig', 'POST'] as const
}

export function usePostV1b3ProjectsProjectIdJobsJobIdDebugGetConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['getConfig']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['jobs']
            >['debug']['getConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['getConfig']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['getConfig']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1b3ProjectsProjectIdJobsJobIdDebugGetConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['jobs']
            >['debug']['getConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['getConfig']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['getConfig']['post']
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
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['jobs']
              >['debug']['getConfig']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['jobs']
              >['debug']['getConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .jobs(params2)
          .debug.getConfig.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdJobsJobIdDebugSendCaptureKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/jobs/{jobId}/debug/sendCapture', 'POST'] as const
}

export function usePostV1b3ProjectsProjectIdJobsJobIdDebugSendCapture<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['sendCapture']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['jobs']
            >['debug']['sendCapture']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['jobs']
          >['debug']['sendCapture']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['jobs']
          >['debug']['sendCapture']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1b3ProjectsProjectIdJobsJobIdDebugSendCaptureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['jobs']
            >['debug']['sendCapture']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['jobs']
          >['debug']['sendCapture']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['jobs']
          >['debug']['sendCapture']['post']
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
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['jobs']
              >['debug']['sendCapture']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['jobs']
              >['debug']['sendCapture']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .jobs(params2)
          .debug.sendCapture.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdJobsJobIdMessagesKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/jobs/{jobId}/messages',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1b3ProjectsProjectIdJobsJobIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdJobsJobIdMessagesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .jobs(params2)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdJobsJobIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdJobsJobIdMessagesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .jobs(params2)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdJobsJobIdMetricsKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/jobs/{jobId}/metrics',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1b3ProjectsProjectIdJobsJobIdMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdJobsJobIdMetricsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .jobs(params2)
          .metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdJobsJobIdMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdJobsJobIdMetricsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .jobs(params2)
          .metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdJobsJobIdWorkItemsLeaseKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/jobs/{jobId}/workItems:lease', 'POST'] as const
}

export function usePostV1b3ProjectsProjectIdJobsJobIdWorkItemsLease<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1b3ProjectsProjectIdJobsJobIdWorkItemsLeaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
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
              ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .jobs(params2)
          ['workItems:lease'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatusKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/jobs/{jobId}/workItems:reportStatus', 'POST'] as const
}

export function usePostV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1b3.projects>['jobs']
        >['workItems:reportStatus']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['jobs']
            >['workItems:reportStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['jobs']
          >['workItems:reportStatus']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['jobs']
          >['workItems:reportStatus']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['jobs']
            >['workItems:reportStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['jobs']
          >['workItems:reportStatus']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['jobs']
          >['workItems:reportStatus']['post']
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
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['jobs']
              >['workItems:reportStatus']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['jobs']
              >['workItems:reportStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .jobs(params2)
          ['workItems:reportStatus'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdJobsAggregatedKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1b3', '/v1b3/projects/{projectId}/jobs:aggregated', params, keyArgs] as const
}

export function useGetV1b3ProjectsProjectIdJobsAggregated<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdJobsAggregatedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          ['jobs:aggregated'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdJobsAggregated<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdJobsAggregatedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          ['jobs:aggregated'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdLocationsLocationWorkerMessagesKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/locations/{location}/WorkerMessages', 'POST'] as const
}

export function usePostV1b3ProjectsProjectIdLocationsLocationWorkerMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['WorkerMessages']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['locations']
            >['WorkerMessages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['WorkerMessages']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['WorkerMessages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1b3ProjectsProjectIdLocationsLocationWorkerMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['locations']
            >['WorkerMessages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['WorkerMessages']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['WorkerMessages']['post']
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
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['locations']
              >['WorkerMessages']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['locations']
              >['WorkerMessages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .WorkerMessages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunchKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/flexTemplates:launch',
    'POST',
  ] as const
}

export function usePostV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1b3.projects>['locations']
        >['flexTemplates:launch']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['locations']
            >['flexTemplates:launch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['locations']
          >['flexTemplates:launch']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['locations']
          >['flexTemplates:launch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['locations']
            >['flexTemplates:launch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['locations']
          >['flexTemplates:launch']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['locations']
          >['flexTemplates:launch']['post']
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
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['locations']
              >['flexTemplates:launch']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['locations']
              >['flexTemplates:launch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          ['flexTemplates:launch'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdLocationsLocationJobsKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1b3ProjectsProjectIdLocationsLocationJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdLocationsLocationJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/locations/{location}/jobs', 'POST'] as const
}

export function usePostV1b3ProjectsProjectIdLocationsLocationJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1b3ProjectsProjectIdLocationsLocationJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']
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
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1b3ProjectsProjectIdLocationsLocationJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdLocationsLocationJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1b3ProjectsProjectIdLocationsLocationJobsJobIdKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}', 'PUT'] as const
}

export function usePutV1b3ProjectsProjectIdLocationsLocationJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1b3ProjectsProjectIdLocationsLocationJobsJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['put']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfigKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/debug/getConfig',
    'POST',
  ] as const
}

export function usePostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['debug']['getConfig']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['debug']['getConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['debug']['getConfig']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['debug']['getConfig']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['debug']['getConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['debug']['getConfig']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['debug']['getConfig']['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['debug']['getConfig']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['debug']['getConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .debug.getConfig.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCaptureKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/debug/sendCapture',
    'POST',
  ] as const
}

export function usePostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCapture<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['debug']['sendCapture']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['debug']['sendCapture']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['debug']['sendCapture']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['debug']['sendCapture']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCaptureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['debug']['sendCapture']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['debug']['sendCapture']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['debug']['sendCapture']['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['debug']['sendCapture']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['debug']['sendCapture']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .debug.sendCapture.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
    >['executionDetails']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/executionDetails',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['executionDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['executionDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['executionDetails']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['executionDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .executionDetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['executionDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['executionDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['executionDetails']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['executionDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .executionDetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
    >['messages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/messages',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
    >['metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/metrics',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
) {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/snapshots',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['snapshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['snapshots']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['snapshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .snapshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['snapshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['snapshots']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['snapshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .snapshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['stages']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['stages']
    >['executionDetails']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/stages/{stageId}/executionDetails',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['stages']
        >['executionDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['stages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['stages']
            >['executionDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['stages']
      >['executionDetails']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['stages']
            >['executionDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .stages(params4)
          .executionDetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['stages']
        >['executionDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['stages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['stages']
            >['executionDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['stages']
      >['executionDetails']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['stages']
            >['executionDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          .stages(params4)
          .executionDetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLeaseKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/workItems:lease',
    'POST',
  ] as const
}

export function usePostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLease<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['workItems:lease']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['workItems:lease']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['workItems:lease']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['workItems:lease']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLeaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['workItems:lease']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['workItems:lease']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['workItems:lease']['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['workItems:lease']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['workItems:lease']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          ['workItems:lease'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatusKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/workItems:reportStatus',
    'POST',
  ] as const
}

export function usePostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['workItems:reportStatus']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['workItems:reportStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['workItems:reportStatus']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['workItems:reportStatus']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['workItems:reportStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['workItems:reportStatus']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['workItems:reportStatus']['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['workItems:reportStatus']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['workItems:reportStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .jobs(params3)
          ['workItems:reportStatus'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdLocationsLocationSnapshotsKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/snapshots',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1b3ProjectsProjectIdLocationsLocationSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationSnapshotsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .snapshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdLocationsLocationSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationSnapshotsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .snapshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
  >[0],
) {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/snapshots/{snapshotId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .snapshots(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .snapshots(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/snapshots/{snapshotId}',
    'DELETE',
  ] as const
}

export function useDeleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
          >['delete']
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
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .snapshots(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdLocationsLocationTemplatesKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/locations/{location}/templates', 'POST'] as const
}

export function usePostV1b3ProjectsProjectIdLocationsLocationTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1b3ProjectsProjectIdLocationsLocationTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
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
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          .templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdLocationsLocationTemplatesGetKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/templates:get',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1b3ProjectsProjectIdLocationsLocationTemplatesGet<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationTemplatesGetKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          ['templates:get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdLocationsLocationTemplatesGet<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdLocationsLocationTemplatesGetKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          ['templates:get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdLocationsLocationTemplatesLaunchKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/templates:launch',
    'POST',
  ] as const
}

export function usePostV1b3ProjectsProjectIdLocationsLocationTemplatesLaunch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:launch']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['locations']
            >['templates:launch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['locations']
          >['templates:launch']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['locations']
          >['templates:launch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1b3ProjectsProjectIdLocationsLocationTemplatesLaunchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['locations']
            >['templates:launch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['locations']
          >['templates:launch']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['locations']
          >['templates:launch']['post']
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
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['locations']
              >['templates:launch']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['locations']
              >['templates:launch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .locations(params2)
          ['templates:launch'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdSnapshotsKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1b3', '/v1b3/projects/{projectId}/snapshots', params, keyArgs] as const
}

export function useGetV1b3ProjectsProjectIdSnapshots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdSnapshotsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3.projects(params).snapshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdSnapshots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdSnapshotsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3.projects(params).snapshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1b3ProjectsProjectIdSnapshotsKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/snapshots', 'DELETE'] as const
}

export function useDeleteV1b3ProjectsProjectIdSnapshots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1b3ProjectsProjectIdSnapshotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .snapshots.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdSnapshotsSnapshotIdKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/snapshots/{snapshotId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1b3ProjectsProjectIdSnapshotsSnapshotId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdSnapshotsSnapshotIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .snapshots(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdSnapshotsSnapshotId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdSnapshotsSnapshotIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          .snapshots(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdTemplatesKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/templates', 'POST'] as const
}

export function usePostV1b3ProjectsProjectIdTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1b3.projects>['templates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1b3ProjectsProjectIdTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1b3.projects>['templates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1b3.projects>['templates']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          .templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1b3ProjectsProjectIdTemplatesGetKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1b3', '/v1b3/projects/{projectId}/templates:get', params, keyArgs] as const
}

export function useGetV1b3ProjectsProjectIdTemplatesGet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdTemplatesGetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          ['templates:get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1b3ProjectsProjectIdTemplatesGet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1b3ProjectsProjectIdTemplatesGetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1b3
          .projects(params)
          ['templates:get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1b3ProjectsProjectIdTemplatesLaunchKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/templates:launch', 'POST'] as const
}

export function usePostV1b3ProjectsProjectIdTemplatesLaunch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1b3ProjectsProjectIdTemplatesLaunchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1b3.projects>['templates:launch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1b3
          .projects(params)
          ['templates:launch'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
