import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getDirectoriesKey() {
  return ['directories'] as const
}

export function getDistributionsKey() {
  return ['distributions'] as const
}

export function getEventsubscriptionsKey() {
  return ['eventsubscriptions'] as const
}

export function getSurveyDefinitionsKey() {
  return ['survey-definitions'] as const
}

export function getPostDirectoriesDirectoryIdMailinglistsMailingListIdContactsMutationKey() {
  return [
    'directories',
    '/directories/{DirectoryId}/mailinglists/{MailingListId}/contacts',
    'POST',
  ] as const
}

export function getPostDirectoriesDirectoryIdMailinglistsMailingListIdContactsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.directories>[0],
  params2: Parameters<ReturnType<typeof client.directories>['mailinglists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDirectoriesDirectoryIdMailinglistsMailingListIdContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .directories(params)
        .mailinglists(params2)
        .contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDirectoriesDirectoryIdMailinglistsMailingListIdContacts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.directories>[0],
  params2: () => Parameters<ReturnType<typeof client.directories>['mailinglists']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.directories>['mailinglists']
                >['contacts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostDirectoriesDirectoryIdMailinglistsMailingListIdContactsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDistributionsQueryKey(options: Parameters<typeof client.distributions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['distributions', '/distributions', keyArgs] as const
}

export function getDistributionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.get>>['error'], null>,
>(options: Parameters<typeof client.distributions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDistributionsQueryKey>
  >({
    queryKey: getDistributionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.distributions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDistributions<
  TData = Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDistributionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.distributions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDistributionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDistributionsMutationKey() {
  return ['distributions', '/distributions', 'POST'] as const
}

export function getPostDistributionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.distributions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.distributions.post>[0]
      options?: Parameters<typeof client.distributions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDistributionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.distributions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDistributions<
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.distributions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.distributions.post>[0]
            options?: Parameters<typeof client.distributions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDistributionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDistributionsDistributionIdLinksQueryKey(
  params: Parameters<typeof client.distributions>[0],
  options: Parameters<ReturnType<typeof client.distributions>['links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['distributions', '/distributions/{DistributionId}/links', params, keyArgs] as const
}

export function getDistributionsDistributionIdLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.distributions>[0],
  options: Parameters<ReturnType<typeof client.distributions>['links']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistributionsDistributionIdLinksQueryKey>
  >({
    queryKey: getDistributionsDistributionIdLinksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .distributions(params)
        .links.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDistributionsDistributionIdLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.distributions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDistributionsDistributionIdLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.distributions>['links']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDistributionsDistributionIdLinksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostEventsubscriptionsIndexMutationKey() {
  return ['eventsubscriptions', '/eventsubscriptions/', 'POST'] as const
}

export function getPostEventsubscriptionsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsubscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eventsubscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eventsubscriptions.post>[0]
      options?: Parameters<typeof client.eventsubscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsubscriptionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventsubscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEventsubscriptionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsubscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.eventsubscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.eventsubscriptions.post>[0]
            options?: Parameters<typeof client.eventsubscriptions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEventsubscriptionsIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEventsubscriptionsIndexMutationKey() {
  return ['eventsubscriptions', '/eventsubscriptions/', 'DELETE'] as const
}

export function getDeleteEventsubscriptionsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsubscriptions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eventsubscriptions.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eventsubscriptions.delete>[0]
      options?: Parameters<typeof client.eventsubscriptions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventsubscriptionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventsubscriptions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEventsubscriptionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsubscriptions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.eventsubscriptions.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.eventsubscriptions.delete>[0]
            options?: Parameters<typeof client.eventsubscriptions.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEventsubscriptionsIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventsubscriptionsSubscriptionIdQueryKey(
  params: Parameters<typeof client.eventsubscriptions>[0],
) {
  return ['eventsubscriptions', '/eventsubscriptions/{SubscriptionId}', params] as const
}

export function getEventsubscriptionsSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventsubscriptions>[0],
  options?: Parameters<ReturnType<typeof client.eventsubscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsubscriptionsSubscriptionIdQueryKey>
  >({
    queryKey: getEventsubscriptionsSubscriptionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .eventsubscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEventsubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.eventsubscriptions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsubscriptionsSubscriptionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eventsubscriptions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEventsubscriptionsSubscriptionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSurveyDefinitionsSurveyIdQueryKey(
  params: Parameters<(typeof client)['survey-definitions']>[0],
) {
  return ['survey-definitions', '/survey-definitions/{SurveyId}', params] as const
}

export function getSurveyDefinitionsSurveyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['survey-definitions']>[0],
  options?: Parameters<ReturnType<(typeof client)['survey-definitions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSurveyDefinitionsSurveyIdQueryKey>
  >({
    queryKey: getSurveyDefinitionsSurveyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['survey-definitions'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSurveyDefinitionsSurveyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['survey-definitions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSurveyDefinitionsSurveyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['survey-definitions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSurveyDefinitionsSurveyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
