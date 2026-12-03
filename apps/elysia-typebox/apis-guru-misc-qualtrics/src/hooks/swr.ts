import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostDirectoriesDirectoryIdMailinglistsMailingListIdContactsKey() {
  return [
    'directories',
    '/directories/{DirectoryId}/mailinglists/{MailingListId}/contacts',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.directories>[0],
  params2: Parameters<ReturnType<typeof client.directories>['mailinglists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDirectoriesDirectoryIdMailinglistsMailingListIdContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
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
              ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.directories>['mailinglists']>['contacts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .directories(params)
          .mailinglists(params2)
          .contacts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDistributionsKey(options: Parameters<typeof client.distributions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['distributions', '/distributions', keyArgs] as const
}

export function useGetDistributions<
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.distributions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDistributionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.distributions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDistributions<
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.distributions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDistributionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.distributions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.distributions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDistributionsKey() {
  return ['distributions', '/distributions', 'POST'] as const
}

export function usePostDistributions<
  TError = Exclude<Awaited<ReturnType<typeof client.distributions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.distributions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.distributions.post>[0]
      options?: Parameters<typeof client.distributions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDistributionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.distributions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.distributions.post>[0]
        options?: Parameters<typeof client.distributions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.distributions.post>[0]
            options?: Parameters<typeof client.distributions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.distributions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDistributionsDistributionIdLinksKey(
  params: Parameters<typeof client.distributions>[0],
  options: Parameters<ReturnType<typeof client.distributions>['links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['distributions', '/distributions/{DistributionId}/links', params, keyArgs] as const
}

export function useGetDistributionsDistributionIdLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.distributions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.distributions>['links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDistributionsDistributionIdLinksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.distributions(params).links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDistributionsDistributionIdLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.distributions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.distributions>['links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDistributionsDistributionIdLinksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.distributions>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.distributions(params).links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEventsubscriptionsIndexKey() {
  return ['eventsubscriptions', '/eventsubscriptions/', 'POST'] as const
}

export function usePostEventsubscriptionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsubscriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.eventsubscriptions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eventsubscriptions.post>[0]
      options?: Parameters<typeof client.eventsubscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsubscriptionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.eventsubscriptions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eventsubscriptions.post>[0]
        options?: Parameters<typeof client.eventsubscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eventsubscriptions.post>[0]
            options?: Parameters<typeof client.eventsubscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eventsubscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEventsubscriptionsIndexKey() {
  return ['eventsubscriptions', '/eventsubscriptions/', 'DELETE'] as const
}

export function useDeleteEventsubscriptionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsubscriptions.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.eventsubscriptions.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eventsubscriptions.delete>[0]
      options?: Parameters<typeof client.eventsubscriptions.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEventsubscriptionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eventsubscriptions.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eventsubscriptions.delete>[0]
        options?: Parameters<typeof client.eventsubscriptions.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eventsubscriptions.delete>[0]
            options?: Parameters<typeof client.eventsubscriptions.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.eventsubscriptions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventsubscriptionsSubscriptionIdKey(
  params: Parameters<typeof client.eventsubscriptions>[0],
) {
  return ['eventsubscriptions', '/eventsubscriptions/{SubscriptionId}', params] as const
}

export function useGetEventsubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventsubscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eventsubscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsubscriptionsSubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eventsubscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventsubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventsubscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eventsubscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsubscriptionsSubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eventsubscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eventsubscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSurveyDefinitionsSurveyIdKey(
  params: Parameters<(typeof client)['survey-definitions']>[0],
) {
  return ['survey-definitions', '/survey-definitions/{SurveyId}', params] as const
}

export function useGetSurveyDefinitionsSurveyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['survey-definitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['survey-definitions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSurveyDefinitionsSurveyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['survey-definitions'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSurveyDefinitionsSurveyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['survey-definitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['survey-definitions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSurveyDefinitionsSurveyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['survey-definitions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['survey-definitions'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
