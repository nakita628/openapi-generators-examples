import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getWebmastersKey() {
  return ['webmasters'] as const
}

export function getPostV1UrlInspectionIndexInspectKey() {
  return ['v1', '/v1/urlInspection/index:inspect', 'POST'] as const
}

export function usePostV1UrlInspectionIndexInspect<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.urlInspection)['index:inspect']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.urlInspection)['index:inspect']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.urlInspection)['index:inspect']['post']>[0]
      options?: Parameters<(typeof client.v1.urlInspection)['index:inspect']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UrlInspectionIndexInspectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.urlInspection)['index:inspect']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.urlInspection)['index:inspect']['post']>[0]
        options?: Parameters<(typeof client.v1.urlInspection)['index:inspect']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.urlInspection)['index:inspect']['post']>[0]
            options?: Parameters<(typeof client.v1.urlInspection)['index:inspect']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.urlInspection['index:inspect'].post(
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

export function getPostV1UrlTestingToolsMobileFriendlyTestRunKey() {
  return ['v1', '/v1/urlTestingTools/mobileFriendlyTest:run', 'POST'] as const
}

export function usePostV1UrlTestingToolsMobileFriendlyTestRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']>[0]
      options?: Parameters<(typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UrlTestingToolsMobileFriendlyTestRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']>[0]
        options?: Parameters<
          (typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']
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
              (typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.urlTestingTools['mobileFriendlyTest:run'].post(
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

export function getGetWebmastersV3SitesKey() {
  return ['webmasters', '/webmasters/v3/sites'] as const
}

export function useGetWebmastersV3Sites<
  TError = Exclude<Awaited<ReturnType<typeof client.webmasters.v3.sites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webmasters.v3.sites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webmasters.v3.sites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebmastersV3SitesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webmasters.v3.sites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webmasters.v3.sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebmastersV3Sites<
  TError = Exclude<Awaited<ReturnType<typeof client.webmasters.v3.sites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webmasters.v3.sites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webmasters.v3.sites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebmastersV3SitesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webmasters.v3.sites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webmasters.v3.sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebmastersV3SitesSiteUrlKey(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
) {
  return ['webmasters', '/webmasters/v3/sites/{siteUrl}', params] as const
}

export function useGetWebmastersV3SitesSiteUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebmastersV3SitesSiteUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webmasters.v3.sites(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebmastersV3SitesSiteUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebmastersV3SitesSiteUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webmasters.v3.sites(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWebmastersV3SitesSiteUrlKey() {
  return ['webmasters', '/webmasters/v3/sites/{siteUrl}', 'PUT'] as const
}

export function usePutWebmastersV3SitesSiteUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebmastersV3SitesSiteUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webmasters.v3.sites(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebmastersV3SitesSiteUrlKey() {
  return ['webmasters', '/webmasters/v3/sites/{siteUrl}', 'DELETE'] as const
}

export function useDeleteWebmastersV3SitesSiteUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebmastersV3SitesSiteUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webmasters.v3
          .sites(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebmastersV3SitesSiteUrlSearchAnalyticsQueryKey() {
  return ['webmasters', '/webmasters/v3/sites/{siteUrl}/searchAnalytics/query', 'POST'] as const
}

export function usePostWebmastersV3SitesSiteUrlSearchAnalyticsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebmastersV3SitesSiteUrlSearchAnalyticsQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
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
              ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.webmasters.v3
          .sites(params)
          .searchAnalytics.query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebmastersV3SitesSiteUrlSitemapsKey(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
  options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webmasters', '/webmasters/v3/sites/{siteUrl}/sitemaps', params, keyArgs] as const
}

export function useGetWebmastersV3SitesSiteUrlSitemaps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebmastersV3SitesSiteUrlSitemapsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webmasters.v3.sites(params).sitemaps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebmastersV3SitesSiteUrlSitemaps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebmastersV3SitesSiteUrlSitemapsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webmasters.v3.sites(params).sitemaps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebmastersV3SitesSiteUrlSitemapsFeedpathKey(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
  params2: Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>[0],
) {
  return [
    'webmasters',
    '/webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}',
    params,
    params2,
  ] as const
}

export function useGetWebmastersV3SitesSiteUrlSitemapsFeedpath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
  params2: Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebmastersV3SitesSiteUrlSitemapsFeedpathKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webmasters.v3
          .sites(params)
          .sitemaps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebmastersV3SitesSiteUrlSitemapsFeedpath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
  params2: Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebmastersV3SitesSiteUrlSitemapsFeedpathKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webmasters.v3
          .sites(params)
          .sitemaps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWebmastersV3SitesSiteUrlSitemapsFeedpathKey() {
  return ['webmasters', '/webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}', 'PUT'] as const
}

export function usePutWebmastersV3SitesSiteUrlSitemapsFeedpath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
  params2: Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebmastersV3SitesSiteUrlSitemapsFeedpathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']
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
              ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.webmasters.v3
          .sites(params)
          .sitemaps(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebmastersV3SitesSiteUrlSitemapsFeedpathKey() {
  return ['webmasters', '/webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}', 'DELETE'] as const
}

export function useDeleteWebmastersV3SitesSiteUrlSitemapsFeedpath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webmasters.v3.sites>[0],
  params2: Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebmastersV3SitesSiteUrlSitemapsFeedpathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']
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
              ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.webmasters.v3
          .sites(params)
          .sitemaps(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
