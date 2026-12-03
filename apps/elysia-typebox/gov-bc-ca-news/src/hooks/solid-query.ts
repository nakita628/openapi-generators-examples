import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getApiFacebookPostsByUriQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.FacebookPosts.ByUri.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.FacebookPosts.ByUri.get>>['error'], null>,
>(options: Parameters<typeof client.api.FacebookPosts.ByUri.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.FacebookPosts.ByUri.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFacebookPostsByUriQueryKey>
  >({
    queryKey: getApiFacebookPostsByUriQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.FacebookPosts.ByUri.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiFacebookPostsByUri<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.FacebookPosts.ByUri.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.FacebookPosts.ByUri.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.FacebookPosts.ByUri.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiFacebookPostsByUriQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.FacebookPosts.ByUri.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiFacebookPostsByUriQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiHomeQueryKey(options: Parameters<typeof client.api.Home.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Home', keyArgs] as const
}

export function getApiHomeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Home.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Home.get>>['error'], null>,
>(options: Parameters<typeof client.api.Home.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Home.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHomeQueryKey>
  >({
    queryKey: getApiHomeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Home.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiHome<
  TData = Extract<Awaited<ReturnType<typeof client.api.Home.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Home.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Home.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiHomeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Home.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiHomeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiMinistriesQueryKey(options: Parameters<typeof client.api.Ministries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Ministries', keyArgs] as const
}

export function getApiMinistriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Ministries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Ministries.get>>['error'], null>,
>(options: Parameters<typeof client.api.Ministries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Ministries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMinistriesQueryKey>
  >({
    queryKey: getApiMinistriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Ministries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMinistries<
  TData = Extract<Awaited<ReturnType<typeof client.api.Ministries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Ministries.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Ministries.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiMinistriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Ministries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiMinistriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiMinistriesKeyQueryKey(
  params: Parameters<typeof client.api.Ministries>[0],
  options: Parameters<ReturnType<typeof client.api.Ministries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Ministries/{key}', params, keyArgs] as const
}

export function getApiMinistriesKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Ministries>[0],
  options: Parameters<ReturnType<typeof client.api.Ministries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMinistriesKeyQueryKey>
  >({
    queryKey: getApiMinistriesKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Ministries(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiMinistriesKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Ministries>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMinistriesKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Ministries>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiMinistriesKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiMinistriesKeyMinisterQueryKey(
  params: Parameters<typeof client.api.Ministries>[0],
  options: Parameters<ReturnType<typeof client.api.Ministries>['Minister']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Ministries/{key}/Minister', params, keyArgs] as const
}

export function getApiMinistriesKeyMinisterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['Minister']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['Minister']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Ministries>[0],
  options: Parameters<ReturnType<typeof client.api.Ministries>['Minister']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['Minister']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMinistriesKeyMinisterQueryKey>
  >({
    queryKey: getApiMinistriesKeyMinisterQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Ministries(params)
        .Minister.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiMinistriesKeyMinister<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['Minister']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['Minister']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Ministries>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Ministries>['Minister']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMinistriesKeyMinisterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Ministries>['Minister']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiMinistriesKeyMinisterQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiNewslettersQueryKey(
  options: Parameters<typeof client.api.Newsletters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Newsletters', keyArgs] as const
}

export function getApiNewslettersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Newsletters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Newsletters.get>>['error'], null>,
>(options: Parameters<typeof client.api.Newsletters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Newsletters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiNewslettersQueryKey>
  >({
    queryKey: getApiNewslettersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Newsletters.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiNewsletters<
  TData = Extract<Awaited<ReturnType<typeof client.api.Newsletters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Newsletters.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Newsletters.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiNewslettersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Newsletters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiNewslettersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiNewslettersImagesGuidQueryKey(
  params: Parameters<typeof client.api.Newsletters.Images>[0],
  options: Parameters<ReturnType<typeof client.api.Newsletters.Images>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Newsletters/Images/{guid}', params, keyArgs] as const
}

export function getApiNewslettersImagesGuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Newsletters.Images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Newsletters.Images>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Newsletters.Images>[0],
  options: Parameters<ReturnType<typeof client.api.Newsletters.Images>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Newsletters.Images>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNewslettersImagesGuidQueryKey>
  >({
    queryKey: getApiNewslettersImagesGuidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Newsletters.Images(params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiNewslettersImagesGuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Newsletters.Images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Newsletters.Images>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Newsletters.Images>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Newsletters.Images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiNewslettersImagesGuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Newsletters.Images>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiNewslettersImagesGuidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiNewslettersNewsletterKeyQueryKey(
  params: Parameters<typeof client.api.Newsletters>[0],
  options: Parameters<ReturnType<typeof client.api.Newsletters>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Newsletters/{newsletterKey}', params, keyArgs] as const
}

export function getApiNewslettersNewsletterKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Newsletters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Newsletters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Newsletters>[0],
  options: Parameters<ReturnType<typeof client.api.Newsletters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Newsletters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNewslettersNewsletterKeyQueryKey>
  >({
    queryKey: getApiNewslettersNewsletterKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Newsletters(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiNewslettersNewsletterKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Newsletters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Newsletters>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Newsletters>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Newsletters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiNewslettersNewsletterKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Newsletters>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiNewslettersNewsletterKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiNewslettersNewsletterKeyEditionsEditionKeyQueryKey(
  params: Parameters<typeof client.api.Newsletters>[0],
  params2: Parameters<ReturnType<typeof client.api.Newsletters>['Editions']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/Newsletters/{newsletterKey}/Editions/{editionKey}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiNewslettersNewsletterKeyEditionsEditionKeyQueryOptions<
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
  params: Parameters<typeof client.api.Newsletters>[0],
  params2: Parameters<ReturnType<typeof client.api.Newsletters>['Editions']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNewslettersNewsletterKeyEditionsEditionKeyQueryKey>
  >({
    queryKey: getApiNewslettersNewsletterKeyEditionsEditionKeyQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Newsletters(params)
        .Editions(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiNewslettersNewsletterKeyEditionsEditionKey<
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
  params: () => Parameters<typeof client.api.Newsletters>[0],
  params2: () => Parameters<ReturnType<typeof client.api.Newsletters>['Editions']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiNewslettersNewsletterKeyEditionsEditionKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiNewslettersNewsletterKeyEditionsEditionKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyQueryKey(
  params: Parameters<typeof client.api.Newsletters>[0],
  params2: Parameters<ReturnType<typeof client.api.Newsletters>['Editions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']
  >[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/Newsletters/{newsletterKey}/Editions/{editionKey}/Articles/{articleKey}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyQueryOptions<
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
  params: Parameters<typeof client.api.Newsletters>[0],
  params2: Parameters<ReturnType<typeof client.api.Newsletters>['Editions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']
  >[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyQueryKey>
  >({
    queryKey: getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Newsletters(params)
        .Editions(params2)
        .Articles(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKey<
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
  params: () => Parameters<typeof client.api.Newsletters>[0],
  params2: () => Parameters<ReturnType<typeof client.api.Newsletters>['Editions']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.Newsletters>['Editions']>['Articles']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPostsQueryKey(options: Parameters<typeof client.api.Posts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts', keyArgs] as const
}

export function getApiPostsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.get>>['error'], null>,
>(options: Parameters<typeof client.api.Posts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Posts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPostsQueryKey>
  >({
    queryKey: getApiPostsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Posts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPosts<
  TData = Extract<Awaited<ReturnType<typeof client.api.Posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Posts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPostsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Posts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiPostsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPostsKeysIndexKindIndexKeyQueryKey(
  params: Parameters<typeof client.api.Posts.Keys>[0],
  params2: Parameters<ReturnType<typeof client.api.Posts.Keys>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/Keys/{indexKind}/{indexKey}', params, params2, keyArgs] as const
}

export function getApiPostsKeysIndexKindIndexKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Posts.Keys>[0],
  params2: Parameters<ReturnType<typeof client.api.Posts.Keys>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPostsKeysIndexKindIndexKeyQueryKey>
  >({
    queryKey: getApiPostsKeysIndexKindIndexKeyQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Posts.Keys(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPostsKeysIndexKindIndexKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Posts.Keys>[0],
  params2: () => Parameters<ReturnType<typeof client.api.Posts.Keys>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPostsKeysIndexKindIndexKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.Posts.Keys>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiPostsKeysIndexKindIndexKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiPostsKeysReferenceQueryKey(
  params: Parameters<typeof client.api.Posts.Keys>[0],
  options: Parameters<ReturnType<typeof client.api.Posts.Keys>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/Keys/{reference}', params, keyArgs] as const
}

export function getApiPostsKeysReferenceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Posts.Keys>[0],
  options: Parameters<ReturnType<typeof client.api.Posts.Keys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Posts.Keys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPostsKeysReferenceQueryKey>
  >({
    queryKey: getApiPostsKeysReferenceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Posts.Keys(params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPostsKeysReference<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Keys>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Posts.Keys>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts.Keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPostsKeysReferenceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Posts.Keys>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiPostsKeysReferenceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPostsLatestIndexKindIndexKeyQueryKey(
  params: Parameters<typeof client.api.Posts.Latest>[0],
  params2: Parameters<ReturnType<typeof client.api.Posts.Latest>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/Latest/{indexKind}/{indexKey}', params, params2, keyArgs] as const
}

export function getApiPostsLatestIndexKindIndexKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Posts.Latest>[0],
  params2: Parameters<ReturnType<typeof client.api.Posts.Latest>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPostsLatestIndexKindIndexKeyQueryKey>
  >({
    queryKey: getApiPostsLatestIndexKindIndexKeyQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Posts.Latest(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPostsLatestIndexKindIndexKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Posts.Latest>[0],
  params2: () => Parameters<ReturnType<typeof client.api.Posts.Latest>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPostsLatestIndexKindIndexKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.Posts.Latest>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiPostsLatestIndexKindIndexKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiPostsLatestMediaUriMediaTypeQueryKey(
  params: Parameters<typeof client.api.Posts.LatestMediaUri>[0],
  options: Parameters<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/LatestMediaUri/{mediaType}', params, keyArgs] as const
}

export function getApiPostsLatestMediaUriMediaTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Posts.LatestMediaUri>[0],
  options: Parameters<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPostsLatestMediaUriMediaTypeQueryKey>
  >({
    queryKey: getApiPostsLatestMediaUriMediaTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Posts.LatestMediaUri(params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPostsLatestMediaUriMediaType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Posts.LatestMediaUri>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPostsLatestMediaUriMediaTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Posts.LatestMediaUri>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiPostsLatestMediaUriMediaTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPostsKeyQueryKey(
  params: Parameters<typeof client.api.Posts>[0],
  options: Parameters<ReturnType<typeof client.api.Posts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/{key}', params, keyArgs] as const
}

export function getApiPostsKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Posts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.Posts>[0],
  options: Parameters<ReturnType<typeof client.api.Posts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Posts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPostsKeyQueryKey>
  >({
    queryKey: getApiPostsKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Posts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPostsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Posts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.Posts>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPostsKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Posts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiPostsKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiResourceLinksQueryKey(
  options: Parameters<typeof client.api.ResourceLinks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ResourceLinks', keyArgs] as const
}

export function getApiResourceLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ResourceLinks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ResourceLinks.get>>['error'], null>,
>(options: Parameters<typeof client.api.ResourceLinks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.ResourceLinks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiResourceLinksQueryKey>
  >({
    queryKey: getApiResourceLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ResourceLinks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiResourceLinks<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ResourceLinks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ResourceLinks.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.ResourceLinks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiResourceLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.ResourceLinks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiResourceLinksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiSectorsQueryKey(options: Parameters<typeof client.api.Sectors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Sectors', keyArgs] as const
}

export function getApiSectorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Sectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Sectors.get>>['error'], null>,
>(options: Parameters<typeof client.api.Sectors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Sectors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSectorsQueryKey>
  >({
    queryKey: getApiSectorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Sectors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiSectors<
  TData = Extract<Awaited<ReturnType<typeof client.api.Sectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Sectors.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Sectors.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiSectorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Sectors.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiSectorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiSectorsKeyQueryKey(
  params: Parameters<typeof client.api.Sectors>[0],
  options: Parameters<ReturnType<typeof client.api.Sectors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Sectors/{key}', params, keyArgs] as const
}

export function getApiSectorsKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Sectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Sectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Sectors>[0],
  options: Parameters<ReturnType<typeof client.api.Sectors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Sectors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSectorsKeyQueryKey>
  >({
    queryKey: getApiSectorsKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Sectors(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiSectorsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Sectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Sectors>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Sectors>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Sectors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSectorsKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Sectors>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiSectorsKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiServicesQueryKey(options: Parameters<typeof client.api.Services.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Services', keyArgs] as const
}

export function getApiServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Services.get>>['error'], null>,
>(options: Parameters<typeof client.api.Services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiServicesQueryKey>
  >({
    queryKey: getApiServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Services.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiServices<
  TData = Extract<Awaited<ReturnType<typeof client.api.Services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Services.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Services.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Services.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiServicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiServicesKeyQueryKey(
  params: Parameters<typeof client.api.Services>[0],
  options: Parameters<ReturnType<typeof client.api.Services>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Services/{key}', params, keyArgs] as const
}

export function getApiServicesKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Services>[0],
  options: Parameters<ReturnType<typeof client.api.Services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServicesKeyQueryKey>
  >({
    queryKey: getApiServicesKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Services(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiServicesKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Services>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Services>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiServicesKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Services>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiServicesKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiSlidesQueryKey(options: Parameters<typeof client.api.Slides.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Slides', keyArgs] as const
}

export function getApiSlidesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Slides.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Slides.get>>['error'], null>,
>(options: Parameters<typeof client.api.Slides.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Slides.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSlidesQueryKey>
  >({
    queryKey: getApiSlidesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Slides.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiSlides<
  TData = Extract<Awaited<ReturnType<typeof client.api.Slides.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Slides.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Slides.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiSlidesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Slides.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiSlidesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiSlidesIdQueryKey(
  params: Parameters<typeof client.api.Slides>[0],
  options: Parameters<ReturnType<typeof client.api.Slides>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Slides/{id}', params, keyArgs] as const
}

export function getApiSlidesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Slides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Slides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.Slides>[0],
  options: Parameters<ReturnType<typeof client.api.Slides>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Slides>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSlidesIdQueryKey>
  >({
    queryKey: getApiSlidesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Slides(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiSlidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Slides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Slides>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.Slides>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Slides>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSlidesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Slides>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiSlidesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiTagsQueryKey(options: Parameters<typeof client.api.Tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Tags', keyArgs] as const
}

export function getApiTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Tags.get>>['error'], null>,
>(options: Parameters<typeof client.api.Tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsQueryKey>
  >({
    queryKey: getApiTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.Tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Tags.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTagsKeyQueryKey(
  params: Parameters<typeof client.api.Tags>[0],
  options: Parameters<ReturnType<typeof client.api.Tags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Tags/{key}', params, keyArgs] as const
}

export function getApiTagsKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.Tags>[0],
  options: Parameters<ReturnType<typeof client.api.Tags>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Tags>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsKeyQueryKey>
  >({
    queryKey: getApiTagsKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Tags(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTagsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.Tags>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTagsKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiTagsKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiThemesQueryKey(options: Parameters<typeof client.api.Themes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Themes', keyArgs] as const
}

export function getApiThemesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Themes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Themes.get>>['error'], null>,
>(options: Parameters<typeof client.api.Themes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Themes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiThemesQueryKey>
  >({
    queryKey: getApiThemesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Themes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiThemes<
  TData = Extract<Awaited<ReturnType<typeof client.api.Themes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Themes.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Themes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiThemesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Themes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiThemesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiThemesKeyQueryKey(
  params: Parameters<typeof client.api.Themes>[0],
  options: Parameters<ReturnType<typeof client.api.Themes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Themes/{key}', params, keyArgs] as const
}

export function getApiThemesKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Themes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Themes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.Themes>[0],
  options: Parameters<ReturnType<typeof client.api.Themes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Themes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiThemesKeyQueryKey>
  >({
    queryKey: getApiThemesKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Themes(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiThemesKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Themes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Themes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.Themes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Themes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiThemesKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Themes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiThemesKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
