import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<typeof client.directories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.directories>['mailinglists']>[0]>,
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
        .directories(toValue(params))
        .mailinglists(toValue(params2))
        .contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDirectoriesDirectoryIdMailinglistsMailingListIdContacts<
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
  params: MaybeRefOrGetter<Parameters<typeof client.directories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.directories>['mailinglists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostDirectoriesDirectoryIdMailinglistsMailingListIdContactsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDistributionsQueryKey(options: Parameters<typeof client.distributions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['distributions', '/distributions', keyArgs] as const
}

export function getDistributionsQueryOptions(
  options: Parameters<typeof client.distributions.get>[0],
) {
  return {
    queryKey: getDistributionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.distributions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDistributions<
  TData = Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
          ReturnType<typeof getDistributionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.distributions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDistributionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.distributions.get({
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

export function usePostDistributions<
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.distributions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.distributions.post>[0]
            options?: Parameters<typeof client.distributions.post>[1]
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
  const mutationDefaults = getPostDistributionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDistributionsDistributionIdLinksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.distributions>[0]>,
  options: Parameters<ReturnType<typeof client.distributions>['links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'distributions',
    '/distributions/{DistributionId}/links',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDistributionsDistributionIdLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.distributions>[0]>,
  options: Parameters<ReturnType<typeof client.distributions>['links']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistributionsDistributionIdLinksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .distributions(toValue(params))
        .links.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistributionsDistributionIdLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.distributions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistributionsDistributionIdLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.distributions>['links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistributionsDistributionIdLinksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .distributions(toValue(params))
          .links.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostEventsubscriptionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsubscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsubscriptionsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteEventsubscriptionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsubscriptions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEventsubscriptionsIndexMutationOptions<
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

export function getEventsubscriptionsSubscriptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eventsubscriptions>[0]>,
) {
  return ['eventsubscriptions', '/eventsubscriptions/{SubscriptionId}', toValue(params)] as const
}

export function getEventsubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eventsubscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.eventsubscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsubscriptionsSubscriptionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .eventsubscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eventsubscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eventsubscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsubscriptionsSubscriptionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .eventsubscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSurveyDefinitionsSurveyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['survey-definitions']>[0]>,
) {
  return ['survey-definitions', '/survey-definitions/{SurveyId}', toValue(params)] as const
}

export function getSurveyDefinitionsSurveyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['survey-definitions']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['survey-definitions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSurveyDefinitionsSurveyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['survey-definitions'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSurveyDefinitionsSurveyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['survey-definitions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSurveyDefinitionsSurveyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['survey-definitions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSurveyDefinitionsSurveyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['survey-definitions'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
