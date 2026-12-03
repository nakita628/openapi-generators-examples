import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiFacebookPostsByUriQueryKey(
  options: Parameters<typeof client.api.FacebookPosts.ByUri.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/FacebookPosts/ByUri', keyArgs] as const
}

export function getApiFacebookPostsByUriQueryOptions(
  options: Parameters<typeof client.api.FacebookPosts.ByUri.get>[0],
) {
  return {
    queryKey: getApiFacebookPostsByUriQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.FacebookPosts.ByUri.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFacebookPostsByUri<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.FacebookPosts.ByUri.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.FacebookPosts.ByUri.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.FacebookPosts.ByUri.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.FacebookPosts.ByUri.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFacebookPostsByUriQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.FacebookPosts.ByUri.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFacebookPostsByUriQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.FacebookPosts.ByUri.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiHomeQueryKey(options: Parameters<typeof client.api.Home.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Home', keyArgs] as const
}

export function getApiHomeQueryOptions(options: Parameters<typeof client.api.Home.get>[0]) {
  return {
    queryKey: getApiHomeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Home.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiHome<
  TData = Extract<Awaited<ReturnType<typeof client.api.Home.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Home.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Home.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Home.get>>, { error: null }>['data'],
          ReturnType<typeof getApiHomeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Home.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiHomeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Home.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMinistriesQueryKey(options: Parameters<typeof client.api.Ministries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Ministries', keyArgs] as const
}

export function getApiMinistriesQueryOptions(
  options: Parameters<typeof client.api.Ministries.get>[0],
) {
  return {
    queryKey: getApiMinistriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Ministries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMinistries<
  TData = Extract<Awaited<ReturnType<typeof client.api.Ministries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Ministries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Ministries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Ministries.get>>, { error: null }>['data'],
          ReturnType<typeof getApiMinistriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Ministries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMinistriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Ministries.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMinistriesKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Ministries>[0]>,
  options: Parameters<ReturnType<typeof client.api.Ministries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Ministries/{key}', toValue(params), keyArgs] as const
}

export function getApiMinistriesKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Ministries>[0]>,
  options: Parameters<ReturnType<typeof client.api.Ministries>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMinistriesKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Ministries(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiMinistriesKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Ministries>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMinistriesKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Ministries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMinistriesKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Ministries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMinistriesKeyMinisterQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Ministries>[0]>,
  options: Parameters<ReturnType<typeof client.api.Ministries>['Minister']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Ministries/{key}/Minister', toValue(params), keyArgs] as const
}

export function getApiMinistriesKeyMinisterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Ministries>[0]>,
  options: Parameters<ReturnType<typeof client.api.Ministries>['Minister']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMinistriesKeyMinisterQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Ministries(toValue(params))
        .Minister.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiMinistriesKeyMinister<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['Minister']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['Minister']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Ministries>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['Minister']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['Minister']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMinistriesKeyMinisterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Ministries>['Minister']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMinistriesKeyMinisterQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Ministries(toValue(params))
          .Minister.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiNewslettersQueryKey(
  options: Parameters<typeof client.api.Newsletters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Newsletters', keyArgs] as const
}

export function getApiNewslettersQueryOptions(
  options: Parameters<typeof client.api.Newsletters.get>[0],
) {
  return {
    queryKey: getApiNewslettersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Newsletters.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiNewsletters<
  TData = Extract<Awaited<ReturnType<typeof client.api.Newsletters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Newsletters.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Newsletters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Newsletters.get>>, { error: null }>['data'],
          ReturnType<typeof getApiNewslettersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Newsletters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiNewslettersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Newsletters.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiNewslettersImagesGuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Newsletters.Images>[0]>,
  options: Parameters<ReturnType<typeof client.api.Newsletters.Images>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Newsletters/Images/{guid}', toValue(params), keyArgs] as const
}

export function getApiNewslettersImagesGuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Newsletters.Images>[0]>,
  options: Parameters<ReturnType<typeof client.api.Newsletters.Images>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiNewslettersImagesGuidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Newsletters.Images(toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiNewslettersImagesGuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Newsletters.Images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Newsletters.Images>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Newsletters.Images>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Newsletters.Images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Newsletters.Images>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNewslettersImagesGuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Newsletters.Images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNewslettersImagesGuidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Newsletters.Images(toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiNewslettersNewsletterKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Newsletters>[0]>,
  options: Parameters<ReturnType<typeof client.api.Newsletters>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Newsletters/{newsletterKey}', toValue(params), keyArgs] as const
}

export function getApiNewslettersNewsletterKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Newsletters>[0]>,
  options: Parameters<ReturnType<typeof client.api.Newsletters>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiNewslettersNewsletterKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Newsletters(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiNewslettersNewsletterKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Newsletters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Newsletters>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Newsletters>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Newsletters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Newsletters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNewslettersNewsletterKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Newsletters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNewslettersNewsletterKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Newsletters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiNewslettersNewsletterKeyEditionsEditionKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Newsletters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Newsletters>['Editions']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/Newsletters/{newsletterKey}/Editions/{editionKey}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiNewslettersNewsletterKeyEditionsEditionKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Newsletters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Newsletters>['Editions']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiNewslettersNewsletterKeyEditionsEditionKeyQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Newsletters(toValue(params))
        .Editions(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiNewslettersNewsletterKeyEditionsEditionKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Newsletters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Newsletters>['Editions']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNewslettersNewsletterKeyEditionsEditionKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiNewslettersNewsletterKeyEditionsEditionKeyQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Newsletters(toValue(params))
          .Editions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Newsletters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Newsletters>['Editions']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/Newsletters/{newsletterKey}/Editions/{editionKey}/Articles/{articleKey}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Newsletters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Newsletters>['Editions']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Newsletters(toValue(params))
        .Editions(toValue(params2))
        .Articles(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Newsletters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Newsletters>['Editions']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Newsletters(toValue(params))
          .Editions(toValue(params2))
          .Articles(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPostsQueryKey(options: Parameters<typeof client.api.Posts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts', keyArgs] as const
}

export function getApiPostsQueryOptions(options: Parameters<typeof client.api.Posts.get>[0]) {
  return {
    queryKey: getApiPostsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Posts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPosts<
  TData = Extract<Awaited<ReturnType<typeof client.api.Posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Posts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Posts.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPostsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Posts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPostsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Posts.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPostsKeysIndexKindIndexKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.Keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Posts.Keys>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/Posts/Keys/{indexKind}/{indexKey}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiPostsKeysIndexKindIndexKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.Keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Posts.Keys>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPostsKeysIndexKindIndexKeyQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Posts.Keys(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPostsKeysIndexKindIndexKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.Keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Posts.Keys>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPostsKeysIndexKindIndexKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPostsKeysIndexKindIndexKeyQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Posts.Keys(toValue(params))(toValue(params2)).get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPostsKeysReferenceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.Keys>[0]>,
  options: Parameters<ReturnType<typeof client.api.Posts.Keys>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/Keys/{reference}', toValue(params), keyArgs] as const
}

export function getApiPostsKeysReferenceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.Keys>[0]>,
  options: Parameters<ReturnType<typeof client.api.Posts.Keys>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPostsKeysReferenceQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Posts.Keys(toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPostsKeysReference<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Keys>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.Keys>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts.Keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts.Keys>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPostsKeysReferenceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Posts.Keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPostsKeysReferenceQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Posts.Keys(toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPostsLatestIndexKindIndexKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.Latest>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Posts.Latest>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/Posts/Latest/{indexKind}/{indexKey}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiPostsLatestIndexKindIndexKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.Latest>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Posts.Latest>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPostsLatestIndexKindIndexKeyQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Posts.Latest(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPostsLatestIndexKindIndexKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.Latest>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Posts.Latest>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPostsLatestIndexKindIndexKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPostsLatestIndexKindIndexKeyQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Posts.Latest(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPostsLatestMediaUriMediaTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.LatestMediaUri>[0]>,
  options: Parameters<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/LatestMediaUri/{mediaType}', toValue(params), keyArgs] as const
}

export function getApiPostsLatestMediaUriMediaTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.LatestMediaUri>[0]>,
  options: Parameters<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPostsLatestMediaUriMediaTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Posts.LatestMediaUri(toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPostsLatestMediaUriMediaType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.LatestMediaUri>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPostsLatestMediaUriMediaTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPostsLatestMediaUriMediaTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Posts.LatestMediaUri(toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPostsKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts>[0]>,
  options: Parameters<ReturnType<typeof client.api.Posts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/{key}', toValue(params), keyArgs] as const
}

export function getApiPostsKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts>[0]>,
  options: Parameters<ReturnType<typeof client.api.Posts>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPostsKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Posts(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPostsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Posts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPostsKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Posts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPostsKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Posts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiResourceLinksQueryKey(
  options: Parameters<typeof client.api.ResourceLinks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ResourceLinks', keyArgs] as const
}

export function getApiResourceLinksQueryOptions(
  options: Parameters<typeof client.api.ResourceLinks.get>[0],
) {
  return {
    queryKey: getApiResourceLinksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.ResourceLinks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiResourceLinks<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ResourceLinks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ResourceLinks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.ResourceLinks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.ResourceLinks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiResourceLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.ResourceLinks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiResourceLinksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.ResourceLinks.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSectorsQueryKey(options: Parameters<typeof client.api.Sectors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Sectors', keyArgs] as const
}

export function getApiSectorsQueryOptions(options: Parameters<typeof client.api.Sectors.get>[0]) {
  return {
    queryKey: getApiSectorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Sectors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSectors<
  TData = Extract<Awaited<ReturnType<typeof client.api.Sectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Sectors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Sectors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Sectors.get>>, { error: null }>['data'],
          ReturnType<typeof getApiSectorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Sectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSectorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Sectors.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSectorsKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Sectors>[0]>,
  options: Parameters<ReturnType<typeof client.api.Sectors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Sectors/{key}', toValue(params), keyArgs] as const
}

export function getApiSectorsKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Sectors>[0]>,
  options: Parameters<ReturnType<typeof client.api.Sectors>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSectorsKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Sectors(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSectorsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Sectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Sectors>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Sectors>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Sectors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Sectors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSectorsKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Sectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSectorsKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Sectors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiServicesQueryKey(options: Parameters<typeof client.api.Services.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Services', keyArgs] as const
}

export function getApiServicesQueryOptions(options: Parameters<typeof client.api.Services.get>[0]) {
  return {
    queryKey: getApiServicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Services.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiServices<
  TData = Extract<Awaited<ReturnType<typeof client.api.Services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Services.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Services.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Services.get>>, { error: null }>['data'],
          ReturnType<typeof getApiServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiServicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Services.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiServicesKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Services>[0]>,
  options: Parameters<ReturnType<typeof client.api.Services>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Services/{key}', toValue(params), keyArgs] as const
}

export function getApiServicesKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Services>[0]>,
  options: Parameters<ReturnType<typeof client.api.Services>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiServicesKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Services(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiServicesKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Services>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Services>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Services>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiServicesKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiServicesKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSlidesQueryKey(options: Parameters<typeof client.api.Slides.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Slides', keyArgs] as const
}

export function getApiSlidesQueryOptions(options: Parameters<typeof client.api.Slides.get>[0]) {
  return {
    queryKey: getApiSlidesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Slides.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSlides<
  TData = Extract<Awaited<ReturnType<typeof client.api.Slides.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Slides.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Slides.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Slides.get>>, { error: null }>['data'],
          ReturnType<typeof getApiSlidesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Slides.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSlidesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Slides.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSlidesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Slides>[0]>,
  options: Parameters<ReturnType<typeof client.api.Slides>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Slides/{id}', toValue(params), keyArgs] as const
}

export function getApiSlidesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Slides>[0]>,
  options: Parameters<ReturnType<typeof client.api.Slides>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSlidesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Slides(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSlidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Slides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Slides>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Slides>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Slides>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Slides>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSlidesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Slides>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSlidesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Slides(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTagsQueryKey(options: Parameters<typeof client.api.Tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Tags', keyArgs] as const
}

export function getApiTagsQueryOptions(options: Parameters<typeof client.api.Tags.get>[0]) {
  return {
    queryKey: getApiTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.Tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Tags.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Tags.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTagsKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Tags>[0]>,
  options: Parameters<ReturnType<typeof client.api.Tags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Tags/{key}', toValue(params), keyArgs] as const
}

export function getApiTagsKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Tags>[0]>,
  options: Parameters<ReturnType<typeof client.api.Tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTagsKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Tags(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTagsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Tags>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTagsKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTagsKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiThemesQueryKey(options: Parameters<typeof client.api.Themes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Themes', keyArgs] as const
}

export function getApiThemesQueryOptions(options: Parameters<typeof client.api.Themes.get>[0]) {
  return {
    queryKey: getApiThemesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Themes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiThemes<
  TData = Extract<Awaited<ReturnType<typeof client.api.Themes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Themes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Themes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Themes.get>>, { error: null }>['data'],
          ReturnType<typeof getApiThemesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Themes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiThemesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Themes.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiThemesKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Themes>[0]>,
  options: Parameters<ReturnType<typeof client.api.Themes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Themes/{key}', toValue(params), keyArgs] as const
}

export function getApiThemesKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Themes>[0]>,
  options: Parameters<ReturnType<typeof client.api.Themes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiThemesKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Themes(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiThemesKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Themes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Themes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Themes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Themes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Themes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiThemesKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Themes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiThemesKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Themes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
