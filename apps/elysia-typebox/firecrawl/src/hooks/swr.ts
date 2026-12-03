import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAgentKey() {
  return ['agent'] as const
}

export function getBatchKey() {
  return ['batch'] as const
}

export function getCrawlKey() {
  return ['crawl'] as const
}

export function getExtractKey() {
  return ['extract'] as const
}

export function getFeedbackKey() {
  return ['feedback'] as const
}

export function getInteractKey() {
  return ['interact'] as const
}

export function getMapKey() {
  return ['map'] as const
}

export function getMonitorKey() {
  return ['monitor'] as const
}

export function getParseKey() {
  return ['parse'] as const
}

export function getScrapeKey() {
  return ['scrape'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSupportKey() {
  return ['support'] as const
}

export function getTeamKey() {
  return ['team'] as const
}

export function getGetMonitorKey(options?: Parameters<typeof client.monitor.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['monitor', '/monitor', keyArgs] as const
}

export function useGetMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.monitor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.monitor.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.monitor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.monitor.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.monitor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.monitor.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.monitor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.monitor.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMonitorKey() {
  return ['monitor', '/monitor', 'POST'] as const
}

export function usePostMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.monitor.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.monitor.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.monitor.post>[0]
      options?: Parameters<typeof client.monitor.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMonitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.monitor.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.monitor.post>[0]
        options?: Parameters<typeof client.monitor.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.monitor.post>[0]
            options?: Parameters<typeof client.monitor.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.monitor.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMonitorMonitorIdKey(params: Parameters<typeof client.monitor>[0]) {
  return ['monitor', '/monitor/{monitorId}', params] as const
}

export function useGetMonitorMonitorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitor>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.monitor>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.monitor>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorMonitorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitor(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMonitorMonitorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitor>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.monitor>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.monitor>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorMonitorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitor(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMonitorMonitorIdKey() {
  return ['monitor', '/monitor/{monitorId}', 'DELETE'] as const
}

export function useDeleteMonitorMonitorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitor>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.monitor>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.monitor>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.monitor>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMonitorMonitorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.monitor>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.monitor>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.monitor>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.monitor>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.monitor(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMonitorMonitorIdKey() {
  return ['monitor', '/monitor/{monitorId}', 'PATCH'] as const
}

export function usePatchMonitorMonitorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitor>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.monitor>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.monitor>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.monitor>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMonitorMonitorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.monitor>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.monitor>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.monitor>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.monitor>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.monitor(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMonitorMonitorIdRunKey() {
  return ['monitor', '/monitor/{monitorId}/run', 'POST'] as const
}

export function usePostMonitorMonitorIdRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitor>['run']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.monitor>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.monitor>['run']['post']>[0]
        options?: Parameters<ReturnType<typeof client.monitor>['run']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMonitorMonitorIdRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.monitor>['run']['post']>[0]
        options?: Parameters<ReturnType<typeof client.monitor>['run']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.monitor>['run']['post']>[0]
            options?: Parameters<ReturnType<typeof client.monitor>['run']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.monitor(params).run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMonitorMonitorIdChecksKey(
  params: Parameters<typeof client.monitor>[0],
  options?: Parameters<ReturnType<typeof client.monitor>['checks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['monitor', '/monitor/{monitorId}/checks', params, keyArgs] as const
}

export function useGetMonitorMonitorIdChecks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitor>['checks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.monitor>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['checks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.monitor>['checks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorMonitorIdChecksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['checks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitor(params).checks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMonitorMonitorIdChecks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitor>['checks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.monitor>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['checks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.monitor>['checks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorMonitorIdChecksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitor>['checks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitor(params).checks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMonitorMonitorIdChecksCheckIdKey(
  params: Parameters<typeof client.monitor>[0],
  params2: Parameters<ReturnType<typeof client.monitor>['checks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['monitor', '/monitor/{monitorId}/checks/{checkId}', params, params2, keyArgs] as const
}

export function useGetMonitorMonitorIdChecksCheckId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.monitor>[0],
  params2: Parameters<ReturnType<typeof client.monitor>['checks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorMonitorIdChecksCheckIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitor(params).checks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMonitorMonitorIdChecksCheckId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.monitor>[0],
  params2: Parameters<ReturnType<typeof client.monitor>['checks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorMonitorIdChecksCheckIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitor(params).checks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScrapeKey() {
  return ['scrape', '/scrape', 'POST'] as const
}

export function usePostScrape<
  TError = Exclude<Awaited<ReturnType<typeof client.scrape.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scrape.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scrape.post>[0]
      options?: Parameters<typeof client.scrape.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScrapeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scrape.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scrape.post>[0]
        options?: Parameters<typeof client.scrape.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scrape.post>[0]
            options?: Parameters<typeof client.scrape.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrape.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostScrapeJobIdInteractKey() {
  return ['scrape', '/scrape/{jobId}/interact', 'POST'] as const
}

export function usePostScrapeJobIdInteract<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrape>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scrape>['interact']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scrape>['interact']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScrapeJobIdInteractKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scrape>['interact']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scrape>['interact']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scrape>['interact']['post']>[0]
            options?: Parameters<ReturnType<typeof client.scrape>['interact']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrape(params).interact.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteScrapeJobIdInteractKey() {
  return ['scrape', '/scrape/{jobId}/interact', 'DELETE'] as const
}

export function useDeleteScrapeJobIdInteract<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrape>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scrape>['interact']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scrape>['interact']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScrapeJobIdInteractKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scrape>['interact']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scrape>['interact']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.scrape>['interact']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.scrape>['interact']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrape(params).interact.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostParseKey() {
  return ['parse', '/parse', 'POST'] as const
}

export function usePostParse<
  TError = Exclude<Awaited<ReturnType<typeof client.parse.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.parse.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.parse.post>[0]
      options?: Parameters<typeof client.parse.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostParseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.parse.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.parse.post>[0]
        options?: Parameters<typeof client.parse.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.parse.post>[0]
            options?: Parameters<typeof client.parse.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.parse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetParseFormatsKey() {
  return ['parse', '/parse/formats'] as const
}

export function useGetParseFormats<
  TError = Exclude<Awaited<ReturnType<typeof client.parse.formats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.parse.formats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.parse.formats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetParseFormatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.parse.formats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.parse.formats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetParseFormats<
  TError = Exclude<Awaited<ReturnType<typeof client.parse.formats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.parse.formats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.parse.formats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetParseFormatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.parse.formats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.parse.formats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBatchScrapeKey() {
  return ['batch', '/batch/scrape', 'POST'] as const
}

export function usePostBatchScrape<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.scrape.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.batch.scrape.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.batch.scrape.post>[0]
      options?: Parameters<typeof client.batch.scrape.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchScrapeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.batch.scrape.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.batch.scrape.post>[0]
        options?: Parameters<typeof client.batch.scrape.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.batch.scrape.post>[0]
            options?: Parameters<typeof client.batch.scrape.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.batch.scrape.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBatchScrapeIdKey(params: Parameters<typeof client.batch.scrape>[0]) {
  return ['batch', '/batch/scrape/{id}', params] as const
}

export function useGetBatchScrapeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.batch.scrape>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.batch.scrape>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchScrapeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batch.scrape(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBatchScrapeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.batch.scrape>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.batch.scrape>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchScrapeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batch.scrape(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBatchScrapeIdKey() {
  return ['batch', '/batch/scrape/{id}', 'DELETE'] as const
}

export function useDeleteBatchScrapeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.batch.scrape>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.batch.scrape>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.batch.scrape>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBatchScrapeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.batch.scrape>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.batch.scrape>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.batch.scrape>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.batch.scrape>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.batch.scrape(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBatchScrapeIdErrorsKey(params: Parameters<typeof client.batch.scrape>[0]) {
  return ['batch', '/batch/scrape/{id}/errors', params] as const
}

export function useGetBatchScrapeIdErrors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['errors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.batch.scrape>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['errors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.batch.scrape>['errors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchScrapeIdErrorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['errors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batch.scrape(params).errors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBatchScrapeIdErrors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['errors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.batch.scrape>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['errors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.batch.scrape>['errors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchScrapeIdErrorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['errors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batch.scrape(params).errors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrawlIdKey(params: Parameters<typeof client.crawl>[0]) {
  return ['crawl', '/crawl/{id}', params] as const
}

export function useGetCrawlId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crawl>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crawl>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.crawl>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crawl>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrawlIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.crawl>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crawl(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrawlId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crawl>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crawl>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.crawl>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crawl>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrawlIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.crawl>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crawl(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrawlIdKey() {
  return ['crawl', '/crawl/{id}', 'DELETE'] as const
}

export function useDeleteCrawlId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crawl>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.crawl>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crawl>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crawl>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.crawl>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrawlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crawl>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crawl>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.crawl>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crawl>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.crawl>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crawl(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrawlIdErrorsKey(params: Parameters<typeof client.crawl>[0]) {
  return ['crawl', '/crawl/{id}/errors', params] as const
}

export function useGetCrawlIdErrors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crawl>['errors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crawl>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crawl>['errors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crawl>['errors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrawlIdErrorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crawl>['errors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crawl(params).errors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrawlIdErrors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crawl>['errors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crawl>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crawl>['errors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crawl>['errors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrawlIdErrorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crawl>['errors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crawl(params).errors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrawlKey() {
  return ['crawl', '/crawl', 'POST'] as const
}

export function usePostCrawl<
  TError = Exclude<Awaited<ReturnType<typeof client.crawl.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crawl.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crawl.post>[0]
      options?: Parameters<typeof client.crawl.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrawlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crawl.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crawl.post>[0]
        options?: Parameters<typeof client.crawl.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crawl.post>[0]
            options?: Parameters<typeof client.crawl.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crawl.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrawlParamsPreviewKey() {
  return ['crawl', '/crawl/params-preview', 'POST'] as const
}

export function usePostCrawlParamsPreview<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crawl)['params-preview']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crawl)['params-preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crawl)['params-preview']['post']>[0]
      options?: Parameters<(typeof client.crawl)['params-preview']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrawlParamsPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crawl)['params-preview']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.crawl)['params-preview']['post']>[0]
        options?: Parameters<(typeof client.crawl)['params-preview']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.crawl)['params-preview']['post']>[0]
            options?: Parameters<(typeof client.crawl)['params-preview']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crawl['params-preview'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMapKey() {
  return ['map', '/map', 'POST'] as const
}

export function usePostMap<
  TError = Exclude<Awaited<ReturnType<typeof client.map.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.map.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.map.post>[0]; options?: Parameters<typeof client.map.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.map.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.map.post>[0]
        options?: Parameters<typeof client.map.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.map.post>[0]
            options?: Parameters<typeof client.map.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.map.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExtractKey() {
  return ['extract', '/extract', 'POST'] as const
}

export function usePostExtract<
  TError = Exclude<Awaited<ReturnType<typeof client.extract.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.extract.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.extract.post>[0]
      options?: Parameters<typeof client.extract.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExtractKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.extract.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.extract.post>[0]
        options?: Parameters<typeof client.extract.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.extract.post>[0]
            options?: Parameters<typeof client.extract.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.extract.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExtractIdKey(params: Parameters<typeof client.extract>[0]) {
  return ['extract', '/extract/{id}', params] as const
}

export function useGetExtractId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.extract>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.extract>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extract>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.extract>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetExtractIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extract>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extract(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtractId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.extract>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.extract>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extract>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.extract>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetExtractIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extract>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extract(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAgentKey(options?: Parameters<typeof client.agent.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent', '/agent', keyArgs] as const
}

export function useGetAgent<
  TError = Exclude<Awaited<ReturnType<typeof client.agent.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.agent.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.agent.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAgentKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.agent.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgent<
  TError = Exclude<Awaited<ReturnType<typeof client.agent.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.agent.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.agent.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAgentKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.agent.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAgentKey() {
  return ['agent', '/agent', 'POST'] as const
}

export function usePostAgent<
  TError = Exclude<Awaited<ReturnType<typeof client.agent.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.agent.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.agent.post>[0]
      options?: Parameters<typeof client.agent.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAgentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.agent.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.agent.post>[0]
        options?: Parameters<typeof client.agent.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.agent.post>[0]
            options?: Parameters<typeof client.agent.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.agent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAgentJobIdKey(params: Parameters<typeof client.agent>[0]) {
  return ['agent', '/agent/{jobId}', params] as const
}

export function useGetAgentJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agent>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agent>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.agent>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agent>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAgentJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.agent>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgentJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agent>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agent>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.agent>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agent>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAgentJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.agent>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAgentJobIdKey() {
  return ['agent', '/agent/{jobId}', 'DELETE'] as const
}

export function useDeleteAgentJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agent>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.agent>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.agent>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.agent>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAgentJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.agent>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.agent>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.agent>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.agent>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.agent(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAgentJobIdTraceKey(
  params: Parameters<typeof client.agent>[0],
  options?: Parameters<ReturnType<typeof client.agent>['trace']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent', '/agent/{jobId}/trace', params, keyArgs] as const
}

export function useGetAgentJobIdTrace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agent>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentJobIdTraceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent(params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgentJobIdTrace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agent>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentJobIdTraceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent(params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAgentJobIdSnapshotsSnapshotIdKey(
  params: Parameters<typeof client.agent>[0],
  params2: Parameters<ReturnType<typeof client.agent>['snapshots']>[0],
) {
  return ['agent', '/agent/{jobId}/snapshots/{snapshotId}', params, params2] as const
}

export function useGetAgentJobIdSnapshotsSnapshotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent>[0],
  params2: Parameters<ReturnType<typeof client.agent>['snapshots']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentJobIdSnapshotsSnapshotIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent(params).snapshots(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgentJobIdSnapshotsSnapshotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent>[0],
  params2: Parameters<ReturnType<typeof client.agent>['snapshots']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentJobIdSnapshotsSnapshotIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent(params).snapshots(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrawlActiveKey() {
  return ['crawl', '/crawl/active'] as const
}

export function useGetCrawlActive<
  TError = Exclude<Awaited<ReturnType<typeof client.crawl.active.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crawl.active.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crawl.active.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrawlActiveKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crawl.active.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crawl.active.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrawlActive<
  TError = Exclude<Awaited<ReturnType<typeof client.crawl.active.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crawl.active.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crawl.active.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrawlActiveKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crawl.active.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crawl.active.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamCreditUsageKey() {
  return ['team', '/team/credit-usage'] as const
}

export function useGetTeamCreditUsage<
  TError = Exclude<Awaited<ReturnType<(typeof client.team)['credit-usage']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.team)['credit-usage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.team)['credit-usage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamCreditUsageKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.team)['credit-usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team['credit-usage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamCreditUsage<
  TError = Exclude<Awaited<ReturnType<(typeof client.team)['credit-usage']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.team)['credit-usage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.team)['credit-usage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamCreditUsageKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.team)['credit-usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team['credit-usage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamCreditUsageHistoricalKey(
  options?: Parameters<(typeof client.team)['credit-usage']['historical']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/credit-usage/historical', keyArgs] as const
}

export function useGetTeamCreditUsageHistorical<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.team)['credit-usage']['historical']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.team)['credit-usage']['historical']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.team)['credit-usage']['historical']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamCreditUsageHistoricalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.team)['credit-usage']['historical']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team['credit-usage'].historical.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamCreditUsageHistorical<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.team)['credit-usage']['historical']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.team)['credit-usage']['historical']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.team)['credit-usage']['historical']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamCreditUsageHistoricalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.team)['credit-usage']['historical']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team['credit-usage'].historical.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamTokenUsageKey() {
  return ['team', '/team/token-usage'] as const
}

export function useGetTeamTokenUsage<
  TError = Exclude<Awaited<ReturnType<(typeof client.team)['token-usage']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.team)['token-usage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.team)['token-usage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamTokenUsageKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.team)['token-usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team['token-usage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamTokenUsage<
  TError = Exclude<Awaited<ReturnType<(typeof client.team)['token-usage']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.team)['token-usage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.team)['token-usage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamTokenUsageKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.team)['token-usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team['token-usage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamTokenUsageHistoricalKey(
  options?: Parameters<(typeof client.team)['token-usage']['historical']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/token-usage/historical', keyArgs] as const
}

export function useGetTeamTokenUsageHistorical<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.team)['token-usage']['historical']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.team)['token-usage']['historical']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.team)['token-usage']['historical']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamTokenUsageHistoricalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.team)['token-usage']['historical']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team['token-usage'].historical.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamTokenUsageHistorical<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.team)['token-usage']['historical']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.team)['token-usage']['historical']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.team)['token-usage']['historical']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamTokenUsageHistoricalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.team)['token-usage']['historical']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team['token-usage'].historical.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamQueueStatusKey() {
  return ['team', '/team/queue-status'] as const
}

export function useGetTeamQueueStatus<
  TError = Exclude<Awaited<ReturnType<(typeof client.team)['queue-status']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.team)['queue-status']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.team)['queue-status']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamQueueStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.team)['queue-status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team['queue-status'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamQueueStatus<
  TError = Exclude<Awaited<ReturnType<(typeof client.team)['queue-status']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.team)['queue-status']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.team)['queue-status']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamQueueStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.team)['queue-status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team['queue-status'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamActivityKey(options?: Parameters<typeof client.team.activity.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/activity', keyArgs] as const
}

export function useGetTeamActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.team.activity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.activity.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team.activity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamActivityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.team.activity.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.team.activity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team.activity.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team.activity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamActivityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.team.activity.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team.activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSearchKey() {
  return ['search', '/search', 'POST'] as const
}

export function usePostSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.search.post>[0]
      options?: Parameters<typeof client.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.search.post>[0]
        options?: Parameters<typeof client.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.search.post>[0]
            options?: Parameters<typeof client.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInteractKey(options?: Parameters<typeof client.interact.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['interact', '/interact', keyArgs] as const
}

export function useGetInteract<
  TError = Exclude<Awaited<ReturnType<typeof client.interact.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.interact.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.interact.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInteractKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.interact.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.interact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInteract<
  TError = Exclude<Awaited<ReturnType<typeof client.interact.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.interact.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.interact.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInteractKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.interact.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.interact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInteractKey() {
  return ['interact', '/interact', 'POST'] as const
}

export function usePostInteract<
  TError = Exclude<Awaited<ReturnType<typeof client.interact.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.interact.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.interact.post>[0]
      options?: Parameters<typeof client.interact.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInteractKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.interact.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.interact.post>[0]
        options?: Parameters<typeof client.interact.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.interact.post>[0]
            options?: Parameters<typeof client.interact.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.interact.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInteractSessionIdExecuteKey() {
  return ['interact', '/interact/{sessionId}/execute', 'POST'] as const
}

export function usePostInteractSessionIdExecute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.interact>['execute']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.interact>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.interact>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.interact>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.interact>['execute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInteractSessionIdExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.interact>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.interact>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.interact>['execute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.interact>['execute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.interact>['execute']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.interact(params).execute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInteractSessionIdKey() {
  return ['interact', '/interact/{sessionId}', 'DELETE'] as const
}

export function useDeleteInteractSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.interact>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.interact>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.interact>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.interact>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.interact>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInteractSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.interact>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.interact>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.interact>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.interact>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.interact>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.interact(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScrapeJobIdKey(params: Parameters<typeof client.scrape>[0]) {
  return ['scrape', '/scrape/{jobId}', params] as const
}

export function useGetScrapeJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scrape>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scrape>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrape>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scrape>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetScrapeJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrape>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrape(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScrapeJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scrape>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scrape>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrape>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scrape>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetScrapeJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrape>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrape(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSearchJobIdFeedbackKey() {
  return ['search', '/search/{jobId}/feedback', 'POST'] as const
}

export function usePostSearchJobIdFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search>['feedback']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search>['feedback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.search>['feedback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.search>['feedback']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchJobIdFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search>['feedback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.search>['feedback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.search>['feedback']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.search>['feedback']['post']>[0]
            options?: Parameters<ReturnType<typeof client.search>['feedback']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.search(params).feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSupportAskKey() {
  return ['support', '/support/ask', 'POST'] as const
}

export function usePostSupportAsk<
  TError = Exclude<Awaited<ReturnType<typeof client.support.ask.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.support.ask.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.support.ask.post>[0]
      options?: Parameters<typeof client.support.ask.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSupportAskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.support.ask.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.support.ask.post>[0]
        options?: Parameters<typeof client.support.ask.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.support.ask.post>[0]
            options?: Parameters<typeof client.support.ask.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.support.ask.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSearchResearchPapersKey(
  options: Parameters<typeof client.search.research.papers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/research/papers', keyArgs] as const
}

export function useGetSearchResearchPapers<
  TError = Exclude<Awaited<ReturnType<typeof client.search.research.papers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.research.papers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.research.papers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchResearchPapersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.search.research.papers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.research.papers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchResearchPapers<
  TError = Exclude<Awaited<ReturnType<typeof client.search.research.papers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.research.papers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.research.papers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchResearchPapersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.search.research.papers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.research.papers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchResearchPapersIdKey(
  params: Parameters<typeof client.search.research.papers>[0],
  options?: Parameters<ReturnType<typeof client.search.research.papers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/research/papers/{id}', params, keyArgs] as const
}

export function useGetSearchResearchPapersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.research.papers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.search.research.papers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchResearchPapersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.research.papers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchResearchPapersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.research.papers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.search.research.papers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchResearchPapersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.research.papers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchResearchPapersIdSimilarKey(
  params: Parameters<typeof client.search.research.papers>[0],
  options: Parameters<ReturnType<typeof client.search.research.papers>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/research/papers/{id}/similar', params, keyArgs] as const
}

export function useGetSearchResearchPapersIdSimilar<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.search.research.papers>['similar']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.research.papers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.search.research.papers>['similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchResearchPapersIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.research
          .papers(params)
          .similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchResearchPapersIdSimilar<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.search.research.papers>['similar']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.research.papers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.search.research.papers>['similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchResearchPapersIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.research
          .papers(params)
          .similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchDeveloperKey(
  options: Parameters<typeof client.search.developer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/developer', keyArgs] as const
}

export function useGetSearchDeveloper<
  TError = Exclude<Awaited<ReturnType<typeof client.search.developer.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.developer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.developer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchDeveloperKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.search.developer.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.developer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchDeveloper<
  TError = Exclude<Awaited<ReturnType<typeof client.search.developer.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.developer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.developer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchDeveloperKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.search.developer.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.developer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSearchDeveloperKey() {
  return ['search', '/search/developer', 'POST'] as const
}

export function usePostSearchDeveloper<
  TError = Exclude<Awaited<ReturnType<typeof client.search.developer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.developer.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.search.developer.post>[0]
      options?: Parameters<typeof client.search.developer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchDeveloperKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.search.developer.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.search.developer.post>[0]
        options?: Parameters<typeof client.search.developer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.search.developer.post>[0]
            options?: Parameters<typeof client.search.developer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.search.developer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSearchGovKey(options: Parameters<typeof client.search.gov.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/gov', keyArgs] as const
}

export function useGetSearchGov<
  TError = Exclude<Awaited<ReturnType<typeof client.search.gov.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.gov.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.gov.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchGovKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.search.gov.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.gov.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchGov<
  TError = Exclude<Awaited<ReturnType<typeof client.search.gov.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.gov.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.gov.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchGovKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.search.gov.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.gov.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSearchGovKey() {
  return ['search', '/search/gov', 'POST'] as const
}

export function usePostSearchGov<
  TError = Exclude<Awaited<ReturnType<typeof client.search.gov.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.gov.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.search.gov.post>[0]
      options?: Parameters<typeof client.search.gov.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchGovKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.search.gov.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.search.gov.post>[0]
        options?: Parameters<typeof client.search.gov.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.search.gov.post>[0]
            options?: Parameters<typeof client.search.gov.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.search.gov.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFeedbackKey() {
  return ['feedback', '/feedback', 'POST'] as const
}

export function usePostFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.feedback.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.feedback.post>[0]
      options?: Parameters<typeof client.feedback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.feedback.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.feedback.post>[0]
        options?: Parameters<typeof client.feedback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.feedback.post>[0]
            options?: Parameters<typeof client.feedback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamThreatProtectionKey() {
  return ['team', '/team/threat-protection'] as const
}

export function useGetTeamThreatProtection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.team)['threat-protection']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.team)['threat-protection']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.team)['threat-protection']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamThreatProtectionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.team)['threat-protection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team['threat-protection'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamThreatProtection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.team)['threat-protection']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.team)['threat-protection']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.team)['threat-protection']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamThreatProtectionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.team)['threat-protection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team['threat-protection'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTeamThreatProtectionKey() {
  return ['team', '/team/threat-protection', 'PUT'] as const
}

export function usePutTeamThreatProtection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.team)['threat-protection']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.team)['threat-protection']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.team)['threat-protection']['put']>[0]
      options?: Parameters<(typeof client.team)['threat-protection']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTeamThreatProtectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.team)['threat-protection']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.team)['threat-protection']['put']>[0]
        options?: Parameters<(typeof client.team)['threat-protection']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.team)['threat-protection']['put']>[0]
            options?: Parameters<(typeof client.team)['threat-protection']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.team['threat-protection'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
