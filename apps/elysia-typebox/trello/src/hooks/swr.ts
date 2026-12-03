import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getActionsKey() {
  return ['actions'] as const
}

export function getApplicationsKey() {
  return ['applications'] as const
}

export function getBatchKey() {
  return ['batch'] as const
}

export function getBoardsKey() {
  return ['boards'] as const
}

export function getCardsKey() {
  return ['cards'] as const
}

export function getChecklistsKey() {
  return ['checklists'] as const
}

export function getCustomFieldsKey() {
  return ['customFields'] as const
}

export function getEmojiKey() {
  return ['emoji'] as const
}

export function getEnterprisesKey() {
  return ['enterprises'] as const
}

export function getLabelsKey() {
  return ['labels'] as const
}

export function getListsKey() {
  return ['lists'] as const
}

export function getMembersKey() {
  return ['members'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getPluginsKey() {
  return ['plugins'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getTokensKey() {
  return ['tokens'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getGetActionsIdKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}', params, keyArgs] as const
}

export function useGetActionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutActionsIdKey() {
  return ['actions', '/actions/{id}', 'PUT'] as const
}

export function usePutActionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actions>['put']>[0]
        options: Parameters<ReturnType<typeof client.actions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutActionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actions>['put']>[0]
        options: Parameters<ReturnType<typeof client.actions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.actions>['put']>[0]
            options: Parameters<ReturnType<typeof client.actions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.actions(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteActionsIdKey() {
  return ['actions', '/actions/{id}', 'DELETE'] as const
}

export function useDeleteActionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.actions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteActionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.actions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.actions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.actions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.actions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionsIdFieldKey(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>>[0],
) {
  return ['actions', '/actions/{id}/{field}', params, params2] as const
}

export function useGetActionsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.actions>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.actions>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetActionsIdBoardKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}/board', params, keyArgs] as const
}

export function useGetActionsIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['board']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdBoardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).board.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionsIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['board']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdBoardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).board.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetActionsIdCardKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['card']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}/card', params, keyArgs] as const
}

export function useGetActionsIdCard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['card']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdCardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).card.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionsIdCard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['card']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdCardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).card.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetActionsIdListKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}/list', params, keyArgs] as const
}

export function useGetActionsIdList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['list']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdListKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionsIdList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['list']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdListKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetActionsIdMemberKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}/member', params, keyArgs] as const
}

export function useGetActionsIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['member']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdMemberKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).member.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionsIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['member']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdMemberKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).member.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetActionsIdMemberCreatorKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['memberCreator']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}/memberCreator', params, keyArgs] as const
}

export function useGetActionsIdMemberCreator<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['memberCreator']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdMemberCreatorKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).memberCreator.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionsIdMemberCreator<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['memberCreator']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdMemberCreatorKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).memberCreator.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetActionsIdOrganizationKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['organization']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}/organization', params, keyArgs] as const
}

export function useGetActionsIdOrganization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['organization']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdOrganizationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionsIdOrganization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['organization']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdOrganizationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutActionsIdTextKey() {
  return ['actions', '/actions/{id}/text', 'PUT'] as const
}

export function usePutActionsIdText<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['text']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['text']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actions>['text']['put']>[0]
        options: Parameters<ReturnType<typeof client.actions>['text']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutActionsIdTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['text']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actions>['text']['put']>[0]
        options: Parameters<ReturnType<typeof client.actions>['text']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.actions>['text']['put']>[0]
            options: Parameters<ReturnType<typeof client.actions>['text']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.actions(params).text.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionsIdActionReactionsKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['reactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/reactions', params, keyArgs] as const
}

export function useGetActionsIdActionReactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['reactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdActionReactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).reactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionsIdActionReactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['reactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdActionReactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).reactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionsIdActionReactionsKey() {
  return ['actions', '/actions/{idAction}/reactions', 'POST'] as const
}

export function usePostActionsIdActionReactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.actions>['reactions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.actions>['reactions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionsIdActionReactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.actions>['reactions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.actions>['reactions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.actions>['reactions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.actions>['reactions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.actions(params).reactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionsIdActionReactionsIdKey(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['reactions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/reactions/{id}', params, params2, keyArgs] as const
}

export function useGetActionsIdActionReactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['reactions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdActionReactionsIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).reactions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionsIdActionReactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['reactions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdActionReactionsIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).reactions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteActionsIdActionReactionsIdKey() {
  return ['actions', '/actions/{idAction}/reactions/{id}', 'DELETE'] as const
}

export function useDeleteActionsIdActionReactionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['reactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteActionsIdActionReactionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']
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
              ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .actions(params)
          .reactions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionsIdActionReactionsSummaryKey(
  params: Parameters<typeof client.actions>[0],
) {
  return ['actions', '/actions/{idAction}/reactionsSummary', params] as const
}

export function useGetActionsIdActionReactionsSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactionsSummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['reactionsSummary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['reactionsSummary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdActionReactionsSummaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['reactionsSummary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).reactionsSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionsIdActionReactionsSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactionsSummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['reactionsSummary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actions>['reactionsSummary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionsIdActionReactionsSummaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['reactionsSummary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actions(params).reactionsSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApplicationsKeyComplianceKey(
  params: Parameters<typeof client.applications>[0],
) {
  return ['applications', '/applications/{key}/compliance', params] as const
}

export function useGetApplicationsKeyCompliance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['compliance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.applications>['compliance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.applications>['compliance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApplicationsKeyComplianceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.applications>['compliance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.applications(params).compliance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApplicationsKeyCompliance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['compliance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.applications>['compliance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.applications>['compliance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApplicationsKeyComplianceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.applications>['compliance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.applications(params).compliance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBatchKey(options: Parameters<typeof client.batch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['batch', '/batch', keyArgs] as const
}

export function useGetBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.batch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBatchKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.batch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBatchKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBoardsIdMembershipsKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{id}/memberships', params, keyArgs] as const
}

export function useGetBoardsIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBoardsIdKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{id}', params, keyArgs] as const
}

export function useGetBoardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBoardsIdKey() {
  return ['boards', '/boards/{id}', 'PUT'] as const
}

export function usePutBoardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['put']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBoardsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['put']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.boards>['put']>[0]
            options?: Parameters<ReturnType<typeof client.boards>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBoardsIdKey() {
  return ['boards', '/boards/{id}', 'DELETE'] as const
}

export function useDeleteBoardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBoardsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.boards>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.boards>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBoardsIdFieldKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>>[0],
) {
  return ['boards', '/boards/{id}/{field}', params, params2] as const
}

export function useGetBoardsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBoardsBoardIdActionsKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{boardId}/actions', params, keyArgs] as const
}

export function useGetBoardsBoardIdActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['actions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsBoardIdActionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsBoardIdActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['actions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsBoardIdActionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBoardsBoardIdBoardStarsKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['boardStars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{boardId}/boardStars', params, keyArgs] as const
}

export function useGetBoardsBoardIdBoardStars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['boardStars']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsBoardIdBoardStarsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).boardStars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsBoardIdBoardStars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['boardStars']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsBoardIdBoardStarsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).boardStars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBoardsIdChecklistsKey(params: Parameters<typeof client.boards>[0]) {
  return ['boards', '/boards/{id}/checklists', params] as const
}

export function useGetBoardsIdChecklists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['checklists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdChecklistsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).checklists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdChecklists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['checklists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdChecklistsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).checklists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBoardsIdCardsKey(params: Parameters<typeof client.boards>[0]) {
  return ['boards', '/boards/{id}/cards', params] as const
}

export function useGetBoardsIdCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['cards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdCardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['cards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdCardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBoardsIdCardsFilterKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['cards']>[0],
) {
  return ['boards', '/boards/{id}/cards/{filter}', params, params2] as const
}

export function useGetBoardsIdCardsFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['cards']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdCardsFilterKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).cards(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdCardsFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['cards']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdCardsFilterKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).cards(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBoardsIdCustomFieldsKey(params: Parameters<typeof client.boards>[0]) {
  return ['boards', '/boards/{id}/customFields', params] as const
}

export function useGetBoardsIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['customFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdCustomFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['customFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).customFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBoardsIdLabelsKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{id}/labels', params, keyArgs] as const
}

export function useGetBoardsIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdLabelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdLabelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBoardsIdLabelsKey() {
  return ['boards', '/boards/{id}/labels', 'POST'] as const
}

export function usePostBoardsIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['labels']['post']>[0]
        options: Parameters<ReturnType<typeof client.boards>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBoardsIdLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['labels']['post']>[0]
        options: Parameters<ReturnType<typeof client.boards>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.boards>['labels']['post']>[0]
            options: Parameters<ReturnType<typeof client.boards>['labels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards(params).labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBoardsIdListsKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{id}/lists', params, keyArgs] as const
}

export function useGetBoardsIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBoardsIdListsKey() {
  return ['boards', '/boards/{id}/lists', 'POST'] as const
}

export function usePostBoardsIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['lists']['post']>[0]
        options: Parameters<ReturnType<typeof client.boards>['lists']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBoardsIdListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['lists']['post']>[0]
        options: Parameters<ReturnType<typeof client.boards>['lists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.boards>['lists']['post']>[0]
            options: Parameters<ReturnType<typeof client.boards>['lists']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards(params).lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBoardsIdListsFilterKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['lists']>[0],
) {
  return ['boards', '/boards/{id}/lists/{filter}', params, params2] as const
}

export function useGetBoardsIdListsFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdListsFilterKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).lists(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdListsFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdListsFilterKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).lists(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBoardsIdMembersKey(params: Parameters<typeof client.boards>[0]) {
  return ['boards', '/boards/{id}/members', params] as const
}

export function useGetBoardsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBoardsIdMembersKey() {
  return ['boards', '/boards/{id}/members', 'PUT'] as const
}

export function usePutBoardsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['members']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.boards>['members']['put']>[0]
        options: Parameters<ReturnType<typeof client.boards>['members']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBoardsIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['members']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.boards>['members']['put']>[0]
        options: Parameters<ReturnType<typeof client.boards>['members']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.boards>['members']['put']>[0]
            options: Parameters<ReturnType<typeof client.boards>['members']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards(params).members.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBoardsIdMembersIdMemberKey() {
  return ['boards', '/boards/{id}/members/{idMember}', 'PUT'] as const
}

export function usePutBoardsIdMembersIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBoardsIdMembersIdMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .members(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBoardsIdMembersIdMemberKey() {
  return ['boards', '/boards/{id}/members/{idMember}', 'DELETE'] as const
}

export function useDeleteBoardsIdMembersIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBoardsIdMembersIdMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.boards>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBoardsIdMembershipsIdMembershipKey() {
  return ['boards', '/boards/{id}/memberships/{idMembership}', 'PUT'] as const
}

export function usePutBoardsIdMembershipsIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['memberships']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBoardsIdMembershipsIdMembershipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.boards>['memberships']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .memberships(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBoardsIdMyPrefsEmailPositionKey() {
  return ['boards', '/boards/{id}/myPrefs/emailPosition', 'PUT'] as const
}

export function usePutBoardsIdMyPrefsEmailPosition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>[0]
        options: Parameters<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBoardsIdMyPrefsEmailPositionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>[0]
        options: Parameters<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>[1]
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
              ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .myPrefs.emailPosition.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBoardsIdMyPrefsIdEmailListKey() {
  return ['boards', '/boards/{id}/myPrefs/idEmailList', 'PUT'] as const
}

export function usePutBoardsIdMyPrefsIdEmailList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[0]
        options: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBoardsIdMyPrefsIdEmailListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[0]
        options: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[0]
            options: Parameters<
              ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .myPrefs.idEmailList.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBoardsIdMyPrefsShowSidebarKey() {
  return ['boards', '/boards/{id}/myPrefs/showSidebar', 'PUT'] as const
}

export function usePutBoardsIdMyPrefsShowSidebar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[0]
        options: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBoardsIdMyPrefsShowSidebarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[0]
        options: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[0]
            options: Parameters<
              ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .myPrefs.showSidebar.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBoardsIdMyPrefsShowSidebarActivityKey() {
  return ['boards', '/boards/{id}/myPrefs/showSidebarActivity', 'PUT'] as const
}

export function usePutBoardsIdMyPrefsShowSidebarActivity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBoardsIdMyPrefsShowSidebarActivityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']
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
              ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .myPrefs.showSidebarActivity.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBoardsIdMyPrefsShowSidebarBoardActionsKey() {
  return ['boards', '/boards/{id}/myPrefs/showSidebarBoardActions', 'PUT'] as const
}

export function usePutBoardsIdMyPrefsShowSidebarBoardActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBoardsIdMyPrefsShowSidebarBoardActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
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
              ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .myPrefs.showSidebarBoardActions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBoardsIdMyPrefsShowSidebarMembersKey() {
  return ['boards', '/boards/{id}/myPrefs/showSidebarMembers', 'PUT'] as const
}

export function usePutBoardsIdMyPrefsShowSidebarMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBoardsIdMyPrefsShowSidebarMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']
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
              ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .myPrefs.showSidebarMembers.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBoardsIndexKey() {
  return ['boards', '/boards/', 'POST'] as const
}

export function usePostBoardsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.boards.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.boards.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.boards.post>[0]
      options: Parameters<typeof client.boards.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBoardsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.boards.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.boards.post>[0]
        options: Parameters<typeof client.boards.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.boards.post>[0]
            options: Parameters<typeof client.boards.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBoardsIdCalendarKeyGenerateKey() {
  return ['boards', '/boards/{id}/calendarKey/generate', 'POST'] as const
}

export function usePostBoardsIdCalendarKeyGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBoardsIdCalendarKeyGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>[1]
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
              ReturnType<typeof client.boards>['calendarKey']['generate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.boards>['calendarKey']['generate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .calendarKey.generate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBoardsIdEmailKeyGenerateKey() {
  return ['boards', '/boards/{id}/emailKey/generate', 'POST'] as const
}

export function usePostBoardsIdEmailKeyGenerate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['emailKey']['generate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['emailKey']['generate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['emailKey']['generate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['emailKey']['generate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBoardsIdEmailKeyGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['emailKey']['generate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['emailKey']['generate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['emailKey']['generate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.boards>['emailKey']['generate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.boards>['emailKey']['generate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .emailKey.generate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBoardsIdIdTagsKey() {
  return ['boards', '/boards/{id}/idTags', 'POST'] as const
}

export function usePostBoardsIdIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['idTags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['idTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['idTags']['post']>[0]
        options: Parameters<ReturnType<typeof client.boards>['idTags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBoardsIdIdTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['idTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['idTags']['post']>[0]
        options: Parameters<ReturnType<typeof client.boards>['idTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.boards>['idTags']['post']>[0]
            options: Parameters<ReturnType<typeof client.boards>['idTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards(params).idTags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBoardsIdMarkAsViewedKey() {
  return ['boards', '/boards/{id}/markAsViewed', 'POST'] as const
}

export function usePostBoardsIdMarkAsViewed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['markAsViewed']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['markAsViewed']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBoardsIdMarkAsViewedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['markAsViewed']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[0]
            options?: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards(params).markAsViewed.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBoardsIdBoardPluginsKey(params: Parameters<typeof client.boards>[0]) {
  return ['boards', '/boards/{id}/boardPlugins', params] as const
}

export function useGetBoardsIdBoardPlugins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdBoardPluginsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).boardPlugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdBoardPlugins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdBoardPluginsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).boardPlugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBoardsIdBoardPluginsKey() {
  return ['boards', '/boards/{id}/boardPlugins', 'POST'] as const
}

export function usePostBoardsIdBoardPlugins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['post']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBoardsIdBoardPluginsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['post']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['post']>[0]
            options?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards(params).boardPlugins.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBoardsIdBoardPluginsIdPluginKey() {
  return ['boards', '/boards/{id}/boardPlugins/{idPlugin}', 'DELETE'] as const
}

export function useDeleteBoardsIdBoardPluginsIdPlugin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['boardPlugins']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBoardsIdBoardPluginsIdPluginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']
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
              ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .boardPlugins(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBoardsIdPluginsKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['plugins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{id}/plugins', params, keyArgs] as const
}

export function useGetBoardsIdPlugins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['plugins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['plugins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['plugins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdPluginsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['plugins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).plugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdPlugins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['plugins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['plugins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['plugins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdPluginsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['plugins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).plugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBoardsIdExportsKey() {
  return ['boards', '/boards/{id}/exports', 'POST'] as const
}

export function usePostBoardsIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['exports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['exports']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBoardsIdExportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['exports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['exports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.boards>['exports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.boards>['exports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards(params).exports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBoardsIdExportsIdExportKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['exports']>[0],
) {
  return ['boards', '/boards/{id}/exports/{idExport}', params, params2] as const
}

export function useGetBoardsIdExportsIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['exports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdExportsIdExportKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).exports(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdExportsIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['exports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdExportsIdExportKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).exports(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBoardsIdExportsIdExportKey() {
  return ['boards', '/boards/{id}/exports/{idExport}', 'DELETE'] as const
}

export function useDeleteBoardsIdExportsIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['exports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBoardsIdExportsIdExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.boards>['exports']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .exports(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBoardsIdExportsIdExportDownloadKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['exports']>[0],
) {
  return ['boards', '/boards/{id}/exports/{idExport}/download', params, params2] as const
}

export function useGetBoardsIdExportsIdExportDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['exports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdExportsIdExportDownloadKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .boards(params)
          .exports(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdExportsIdExportDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['exports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdExportsIdExportDownloadKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .boards(params)
          .exports(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBoardsIdExportsMostRecentKey(params: Parameters<typeof client.boards>[0]) {
  return ['boards', '/boards/{id}/exports/mostRecent', params] as const
}

export function useGetBoardsIdExportsMostRecent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdExportsMostRecentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).exports.mostRecent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsIdExportsMostRecent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsIdExportsMostRecentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).exports.mostRecent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCardsKey() {
  return ['cards', '/cards', 'POST'] as const
}

export function usePostCards<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.cards.post>[0]
      options: Parameters<typeof client.cards.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.cards.post>[0]
        options: Parameters<typeof client.cards.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.cards.post>[0]
            options: Parameters<typeof client.cards.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardsIdKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}', params, keyArgs] as const
}

export function useGetCardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCardsIdKey() {
  return ['cards', '/cards/{id}', 'PUT'] as const
}

export function usePutCardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['put']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCardsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['put']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.cards>['put']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cards(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCardsIdKey() {
  return ['cards', '/cards/{id}', 'DELETE'] as const
}

export function useDeleteCardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCardsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.cards>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cards(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardsIdFieldKey(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>>[0],
) {
  return ['cards', '/cards/{id}/{field}', params, params2] as const
}

export function useGetCardsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.cards>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.cards>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCardsIdActionsKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/actions', params, keyArgs] as const
}

export function useGetCardsIdActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['actions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdActionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['actions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdActionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCardsIdAttachmentsKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/attachments', params, keyArgs] as const
}

export function useGetCardsIdAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdAttachmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdAttachmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCardsIdAttachmentsKey() {
  return ['cards', '/cards/{id}/attachments', 'POST'] as const
}

export function usePostCardsIdAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardsIdAttachmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cards(params).attachments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardsIdAttachmentsIdAttachmentKey(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['attachments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/attachments/{idAttachment}', params, params2, keyArgs] as const
}

export function useGetCardsIdAttachmentsIdAttachment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['attachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdAttachmentsIdAttachmentKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).attachments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdAttachmentsIdAttachment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['attachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdAttachmentsIdAttachmentKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).attachments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCardsIdAttachmentsIdAttachmentKey() {
  return ['cards', '/cards/{id}/attachments/{idAttachment}', 'DELETE'] as const
}

export function useDeleteCardsIdAttachmentsIdAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCardsIdAttachmentsIdAttachmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']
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
              ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .attachments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardsIdBoardKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/board', params, keyArgs] as const
}

export function useGetCardsIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['board']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdBoardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).board.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['board']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdBoardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).board.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCardsIdCheckItemStatesKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['checkItemStates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/checkItemStates', params, keyArgs] as const
}

export function useGetCardsIdCheckItemStates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['checkItemStates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdCheckItemStatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).checkItemStates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdCheckItemStates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['checkItemStates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdCheckItemStatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).checkItemStates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCardsIdChecklistsKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['checklists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/checklists', params, keyArgs] as const
}

export function useGetCardsIdChecklists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['checklists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdChecklistsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).checklists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdChecklists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['checklists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdChecklistsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).checklists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCardsIdChecklistsKey() {
  return ['cards', '/cards/{id}/checklists', 'POST'] as const
}

export function usePostCardsIdChecklists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardsIdChecklistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cards(params).checklists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardsIdCheckItemIdCheckItemKey(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checkItem']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/checkItem/{idCheckItem}', params, params2, keyArgs] as const
}

export function useGetCardsIdCheckItemIdCheckItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checkItem']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdCheckItemIdCheckItemKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).checkItem(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdCheckItemIdCheckItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checkItem']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdCheckItemIdCheckItemKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).checkItem(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCardsIdCheckItemIdCheckItemKey() {
  return ['cards', '/cards/{id}/checkItem/{idCheckItem}', 'PUT'] as const
}

export function usePutCardsIdCheckItemIdCheckItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checkItem']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCardsIdCheckItemIdCheckItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .checkItem(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCardsIdCheckItemIdCheckItemKey() {
  return ['cards', '/cards/{id}/checkItem/{idCheckItem}', 'DELETE'] as const
}

export function useDeleteCardsIdCheckItemIdCheckItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checkItem']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCardsIdCheckItemIdCheckItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .checkItem(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardsIdListKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/list', params, keyArgs] as const
}

export function useGetCardsIdList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['list']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdListKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['list']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdListKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCardsIdMembersKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/members', params, keyArgs] as const
}

export function useGetCardsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCardsIdMembersVotedKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['membersVoted']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/membersVoted', params, keyArgs] as const
}

export function useGetCardsIdMembersVoted<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['membersVoted']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdMembersVotedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).membersVoted.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdMembersVoted<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['membersVoted']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdMembersVotedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).membersVoted.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCardsIdMembersVotedKey() {
  return ['cards', '/cards/{id}/membersVoted', 'POST'] as const
}

export function usePostCardsIdMembersVoted<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[0]
        options: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardsIdMembersVotedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[0]
        options: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[0]
            options: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cards(params).membersVoted.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardsIdPluginDataKey(params: Parameters<typeof client.cards>[0]) {
  return ['cards', '/cards/{id}/pluginData', params] as const
}

export function useGetCardsIdPluginData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['pluginData']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['pluginData']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['pluginData']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdPluginDataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['pluginData']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).pluginData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdPluginData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['pluginData']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['pluginData']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['pluginData']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdPluginDataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['pluginData']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).pluginData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCardsIdStickersKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['stickers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/stickers', params, keyArgs] as const
}

export function useGetCardsIdStickers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['stickers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdStickersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).stickers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdStickers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['stickers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdStickersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).stickers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCardsIdStickersKey() {
  return ['cards', '/cards/{id}/stickers', 'POST'] as const
}

export function usePostCardsIdStickers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[0]
        options: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardsIdStickersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[0]
        options: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[0]
            options: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cards(params).stickers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardsIdStickersIdStickerKey(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/stickers/{idSticker}', params, params2, keyArgs] as const
}

export function useGetCardsIdStickersIdSticker<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdStickersIdStickerKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).stickers(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdStickersIdSticker<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdStickersIdStickerKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).stickers(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCardsIdStickersIdStickerKey() {
  return ['cards', '/cards/{id}/stickers/{idSticker}', 'PUT'] as const
}

export function usePutCardsIdStickersIdSticker<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCardsIdStickersIdStickerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .stickers(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCardsIdStickersIdStickerKey() {
  return ['cards', '/cards/{id}/stickers/{idSticker}', 'DELETE'] as const
}

export function useDeleteCardsIdStickersIdSticker<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCardsIdStickersIdStickerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .stickers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCardsIdActionsIdActionCommentsKey() {
  return ['cards', '/cards/{id}/actions/{idAction}/comments', 'PUT'] as const
}

export function usePutCardsIdActionsIdActionComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['actions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCardsIdActionsIdActionCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']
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
              ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .actions(params2)
          .comments.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCardsIdActionsIdActionCommentsKey() {
  return ['cards', '/cards/{id}/actions/{idAction}/comments', 'DELETE'] as const
}

export function useDeleteCardsIdActionsIdActionComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['actions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCardsIdActionsIdActionCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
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
              ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .actions(params2)
          .comments.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCardsIdCardCustomFieldIdCustomFieldItemKey() {
  return ['cards', '/cards/{idCard}/customField/{idCustomField}/item', 'PUT'] as const
}

export function usePutCardsIdCardCustomFieldIdCustomFieldItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['customField']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCardsIdCardCustomFieldIdCustomFieldItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']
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
              ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .customField(params2)
          .item.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCardsIdCardCustomFieldsKey() {
  return ['cards', '/cards/{idCard}/customFields', 'PUT'] as const
}

export function usePutCardsIdCardCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['customFields']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cards>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['customFields']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCardsIdCardCustomFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['customFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cards>['customFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['customFields']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.cards>['customFields']['put']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['customFields']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cards(params).customFields.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardsIdCustomFieldItemsKey(params: Parameters<typeof client.cards>[0]) {
  return ['cards', '/cards/{id}/customFieldItems', params] as const
}

export function useGetCardsIdCustomFieldItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['customFieldItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['customFieldItems']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['customFieldItems']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdCustomFieldItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['customFieldItems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).customFieldItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsIdCustomFieldItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['customFieldItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['customFieldItems']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['customFieldItems']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsIdCustomFieldItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['customFieldItems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).customFieldItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCardsIdActionsCommentsKey() {
  return ['cards', '/cards/{id}/actions/comments', 'POST'] as const
}

export function usePostCardsIdActionsComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['comments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[0]
        options: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardsIdActionsCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[0]
        options: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[0]
            options: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .actions.comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCardsIdIdLabelsKey() {
  return ['cards', '/cards/{id}/idLabels', 'POST'] as const
}

export function usePostCardsIdIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idLabels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['idLabels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardsIdIdLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['idLabels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cards(params).idLabels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCardsIdIdMembersKey() {
  return ['cards', '/cards/{id}/idMembers', 'POST'] as const
}

export function usePostCardsIdIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardsIdIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cards(params).idMembers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCardsIdLabelsKey() {
  return ['cards', '/cards/{id}/labels', 'POST'] as const
}

export function usePostCardsIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['labels']['post']>[0]
        options: Parameters<ReturnType<typeof client.cards>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardsIdLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cards>['labels']['post']>[0]
        options: Parameters<ReturnType<typeof client.cards>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.cards>['labels']['post']>[0]
            options: Parameters<ReturnType<typeof client.cards>['labels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cards(params).labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCardsIdMarkAssociatedNotificationsReadKey() {
  return ['cards', '/cards/{id}/markAssociatedNotificationsRead', 'POST'] as const
}

export function usePostCardsIdMarkAssociatedNotificationsRead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardsIdMarkAssociatedNotificationsReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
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
              ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .markAssociatedNotificationsRead.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCardsIdIdLabelsIdLabelKey() {
  return ['cards', '/cards/{id}/idLabels/{idLabel}', 'DELETE'] as const
}

export function useDeleteCardsIdIdLabelsIdLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['idLabels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCardsIdIdLabelsIdLabelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .idLabels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCardsIdIdMembersIdMemberKey() {
  return ['cards', '/cards/{id}/idMembers/{idMember}', 'DELETE'] as const
}

export function useDeleteCardsIdIdMembersIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['idMembers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCardsIdIdMembersIdMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .idMembers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCardsIdMembersVotedIdMemberKey() {
  return ['cards', '/cards/{id}/membersVoted/{idMember}', 'DELETE'] as const
}

export function useDeleteCardsIdMembersVotedIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['membersVoted']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCardsIdMembersVotedIdMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']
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
              ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .membersVoted(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemKey() {
  return [
    'cards',
    '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}',
    'PUT',
  ] as const
}

export function usePutCardsIdCardChecklistIdChecklistCheckItemIdCheckItem<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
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
                ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .checklist(params2)
          .checkItem(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCardsIdChecklistsIdChecklistKey() {
  return ['cards', '/cards/{id}/checklists/{idChecklist}', 'DELETE'] as const
}

export function useDeleteCardsIdChecklistsIdChecklist<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCardsIdChecklistsIdChecklistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cards(params)
          .checklists(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChecklistsKey() {
  return ['checklists', '/checklists', 'POST'] as const
}

export function usePostChecklists<
  TError = Exclude<Awaited<ReturnType<typeof client.checklists.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.checklists.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.checklists.post>[0]
      options: Parameters<typeof client.checklists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChecklistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.checklists.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.checklists.post>[0]
        options: Parameters<typeof client.checklists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.checklists.post>[0]
            options: Parameters<typeof client.checklists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.checklists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChecklistsIdKey(
  params: Parameters<typeof client.checklists>[0],
  options?: Parameters<ReturnType<typeof client.checklists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{id}', params, keyArgs] as const
}

export function useGetChecklistsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checklists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecklistsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checklists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChecklistsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checklists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecklistsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checklists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutChecklistsIdKey() {
  return ['checklists', '/checklists/{id}', 'PUT'] as const
}

export function usePutChecklistsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.checklists>['put']>[0]
        options?: Parameters<ReturnType<typeof client.checklists>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChecklistsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.checklists>['put']>[0]
        options?: Parameters<ReturnType<typeof client.checklists>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.checklists>['put']>[0]
            options?: Parameters<ReturnType<typeof client.checklists>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.checklists(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChecklistsIdKey() {
  return ['checklists', '/checklists/{id}', 'DELETE'] as const
}

export function useDeleteChecklistsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.checklists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.checklists>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChecklistsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.checklists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.checklists>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.checklists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.checklists>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.checklists(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChecklistsIdFieldKey(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>>[0],
) {
  return ['checklists', '/checklists/{id}/{field}', params, params2] as const
}

export function useGetChecklistsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.checklists>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecklistsIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checklists(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChecklistsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.checklists>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecklistsIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checklists(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutChecklistsIdFieldKey() {
  return ['checklists', '/checklists/{id}/{field}', 'PUT'] as const
}

export function usePutChecklistsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.checklists>>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.checklists>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChecklistsIdFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.checklists>>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.checklists>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.checklists>>['put']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.checklists>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.checklists(params)(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChecklistsIdBoardKey(
  params: Parameters<typeof client.checklists>[0],
  options?: Parameters<ReturnType<typeof client.checklists>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{id}/board', params, keyArgs] as const
}

export function useGetChecklistsIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checklists>['board']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecklistsIdBoardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checklists(params).board.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChecklistsIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checklists>['board']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecklistsIdBoardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checklists(params).board.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChecklistsIdCardsKey(params: Parameters<typeof client.checklists>[0]) {
  return ['checklists', '/checklists/{id}/cards', params] as const
}

export function useGetChecklistsIdCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checklists>['cards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecklistsIdCardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checklists(params).cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChecklistsIdCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checklists>['cards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecklistsIdCardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checklists(params).cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChecklistsIdCheckItemsKey(
  params: Parameters<typeof client.checklists>[0],
  options?: Parameters<ReturnType<typeof client.checklists>['checkItems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{id}/checkItems', params, keyArgs] as const
}

export function useGetChecklistsIdCheckItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checklists>['checkItems']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecklistsIdCheckItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checklists(params).checkItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChecklistsIdCheckItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checklists>['checkItems']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecklistsIdCheckItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checklists(params).checkItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChecklistsIdCheckItemsKey() {
  return ['checklists', '/checklists/{id}/checkItems', 'POST'] as const
}

export function usePostChecklistsIdCheckItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[0]
        options: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChecklistsIdCheckItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[0]
        options: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[0]
            options: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .checklists(params)
          .checkItems.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChecklistsIdCheckItemsIdCheckItemKey(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'checklists',
    '/checklists/{id}/checkItems/{idCheckItem}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetChecklistsIdCheckItemsIdCheckItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecklistsIdCheckItemsIdCheckItemKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .checklists(params)
          .checkItems(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChecklistsIdCheckItemsIdCheckItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecklistsIdCheckItemsIdCheckItemKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .checklists(params)
          .checkItems(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteChecklistsIdCheckItemsIdCheckItemKey() {
  return ['checklists', '/checklists/{id}/checkItems/{idCheckItem}', 'DELETE'] as const
}

export function useDeleteChecklistsIdCheckItemsIdCheckItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChecklistsIdCheckItemsIdCheckItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']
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
              ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .checklists(params)
          .checkItems(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCustomFieldsKey() {
  return ['customFields', '/customFields', 'POST'] as const
}

export function usePostCustomFields<
  TError = Exclude<Awaited<ReturnType<typeof client.customFields.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.customFields.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.customFields.post>[0]
      options?: Parameters<typeof client.customFields.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.customFields.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.customFields.post>[0]
        options?: Parameters<typeof client.customFields.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.customFields.post>[0]
            options?: Parameters<typeof client.customFields.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.customFields.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomFieldsIdKey(params: Parameters<typeof client.customFields>[0]) {
  return ['customFields', '/customFields/{id}', params] as const
}

export function useGetCustomFieldsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customFields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customFields>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomFieldsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customFields(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomFieldsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customFields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customFields>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomFieldsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customFields(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomFieldsIdKey() {
  return ['customFields', '/customFields/{id}', 'PUT'] as const
}

export function usePutCustomFieldsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customFields>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customFields>['put']>[0]
        options?: Parameters<ReturnType<typeof client.customFields>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomFieldsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customFields>['put']>[0]
        options?: Parameters<ReturnType<typeof client.customFields>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.customFields>['put']>[0]
            options?: Parameters<ReturnType<typeof client.customFields>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customFields(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCustomFieldsIdKey() {
  return ['customFields', '/customFields/{id}', 'DELETE'] as const
}

export function useDeleteCustomFieldsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customFields>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customFields>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.customFields>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomFieldsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customFields>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.customFields>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.customFields>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.customFields>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customFields(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomFieldsIdOptionsKey(params: Parameters<typeof client.customFields>[0]) {
  return ['customFields', '/customFields/{id}/options', params] as const
}

export function useGetCustomFieldsIdOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customFields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customFields>['options']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomFieldsIdOptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customFields(params).options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomFieldsIdOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customFields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customFields>['options']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomFieldsIdOptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customFields(params).options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCustomFieldsIdOptionsKey() {
  return ['customFields', '/customFields/{id}/options', 'POST'] as const
}

export function usePostCustomFieldsIdOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customFields>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customFields>['options']['post']>[0]
        options?: Parameters<ReturnType<typeof client.customFields>['options']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomFieldsIdOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customFields>['options']['post']>[0]
        options?: Parameters<ReturnType<typeof client.customFields>['options']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.customFields>['options']['post']>[0]
            options?: Parameters<ReturnType<typeof client.customFields>['options']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customFields(params)
          .options.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomFieldsIdOptionsIdCustomFieldOptionKey(
  params: Parameters<typeof client.customFields>[0],
  params2: Parameters<ReturnType<typeof client.customFields>['options']>[0],
) {
  return [
    'customFields',
    '/customFields/{id}/options/{idCustomFieldOption}',
    params,
    params2,
  ] as const
}

export function useGetCustomFieldsIdOptionsIdCustomFieldOption<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customFields>[0],
  params2: Parameters<ReturnType<typeof client.customFields>['options']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomFieldsIdOptionsIdCustomFieldOptionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .customFields(params)
          .options(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomFieldsIdOptionsIdCustomFieldOption<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customFields>[0],
  params2: Parameters<ReturnType<typeof client.customFields>['options']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomFieldsIdOptionsIdCustomFieldOptionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .customFields(params)
          .options(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCustomFieldsIdOptionsIdCustomFieldOptionKey() {
  return ['customFields', '/customFields/{id}/options/{idCustomFieldOption}', 'DELETE'] as const
}

export function useDeleteCustomFieldsIdOptionsIdCustomFieldOption<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customFields>[0],
  params2: Parameters<ReturnType<typeof client.customFields>['options']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.customFields>['options']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customFields>['options']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomFieldsIdOptionsIdCustomFieldOptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.customFields>['options']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customFields>['options']>['delete']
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
              ReturnType<ReturnType<typeof client.customFields>['options']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customFields>['options']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customFields(params)
          .options(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmojiKey(options?: Parameters<typeof client.emoji.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emoji', '/emoji', keyArgs] as const
}

export function useGetEmoji<
  TError = Exclude<Awaited<ReturnType<typeof client.emoji.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.emoji.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEmojiKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.emoji.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmoji<
  TError = Exclude<Awaited<ReturnType<typeof client.emoji.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.emoji.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEmojiKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.emoji.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnterprisesIdKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}', params, keyArgs] as const
}

export function useGetEnterprisesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnterprisesIdAuditlogKey(params: Parameters<typeof client.enterprises>[0]) {
  return ['enterprises', '/enterprises/{id}/auditlog', params] as const
}

export function useGetEnterprisesIdAuditlog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['auditlog']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['auditlog']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['auditlog']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdAuditlogKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['auditlog']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).auditlog.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesIdAuditlog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['auditlog']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['auditlog']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['auditlog']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdAuditlogKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['auditlog']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).auditlog.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnterprisesIdAdminsKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['admins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/admins', params, keyArgs] as const
}

export function useGetEnterprisesIdAdmins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['admins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['admins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdAdminsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['admins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).admins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesIdAdmins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['admins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['admins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdAdminsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['admins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).admins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnterprisesIdSignupUrlKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['signupUrl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/signupUrl', params, keyArgs] as const
}

export function useGetEnterprisesIdSignupUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['signupUrl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['signupUrl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['signupUrl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdSignupUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['signupUrl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).signupUrl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesIdSignupUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['signupUrl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['signupUrl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['signupUrl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdSignupUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['signupUrl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).signupUrl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnterprisesIdMembersQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['members']['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/members/query', params, keyArgs] as const
}

export function useGetEnterprisesIdMembersQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['members']['query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdMembersQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).members.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesIdMembersQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['members']['query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdMembersQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).members.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnterprisesIdMembersKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/members', params, keyArgs] as const
}

export function useGetEnterprisesIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnterprisesIdMembersIdMemberKey(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/members/{idMember}', params, params2, keyArgs] as const
}

export function useGetEnterprisesIdMembersIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdMembersIdMemberKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).members(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesIdMembersIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdMembersIdMemberKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).members(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnterprisesIdTransferrableOrganizationIdOrganizationKey(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['transferrable']['organization']>[0],
) {
  return [
    'enterprises',
    '/enterprises/{id}/transferrable/organization/{idOrganization}',
    params,
    params2,
  ] as const
}

export function useGetEnterprisesIdTransferrableOrganizationIdOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.enterprises>['transferrable']['organization']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['transferrable']['organization']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.enterprises>['transferrable']['organization']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enterprises>['transferrable']['organization']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdTransferrableOrganizationIdOrganizationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.enterprises>['transferrable']['organization']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enterprises(params)
          .transferrable.organization(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesIdTransferrableOrganizationIdOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.enterprises>['transferrable']['organization']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['transferrable']['organization']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.enterprises>['transferrable']['organization']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enterprises>['transferrable']['organization']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdTransferrableOrganizationIdOrganizationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.enterprises>['transferrable']['organization']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enterprises(params)
          .transferrable.organization(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnterprisesIdTransferrableBulkIdOrganizationsKey(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['transferrable']['bulk']>[0],
) {
  return [
    'enterprises',
    '/enterprises/{id}/transferrable/bulk/{idOrganizations}',
    params,
    params2,
  ] as const
}

export function useGetEnterprisesIdTransferrableBulkIdOrganizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['transferrable']['bulk']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdTransferrableBulkIdOrganizationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enterprises(params)
          .transferrable.bulk(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesIdTransferrableBulkIdOrganizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['transferrable']['bulk']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdTransferrableBulkIdOrganizationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enterprises(params)
          .transferrable.bulk(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnterprisesIdClaimableOrganizationsKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/claimableOrganizations', params, keyArgs] as const
}

export function useGetEnterprisesIdClaimableOrganizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdClaimableOrganizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enterprises(params)
          .claimableOrganizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesIdClaimableOrganizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdClaimableOrganizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enterprises(params)
          .claimableOrganizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnterprisesIdPendingOrganizationsKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/pendingOrganizations', params, keyArgs] as const
}

export function useGetEnterprisesIdPendingOrganizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdPendingOrganizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enterprises(params)
          .pendingOrganizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesIdPendingOrganizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdPendingOrganizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enterprises(params)
          .pendingOrganizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEnterprisesIdTokensKey() {
  return ['enterprises', '/enterprises/{id}/tokens', 'POST'] as const
}

export function usePostEnterprisesIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['tokens']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.enterprises>['tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.enterprises>['tokens']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnterprisesIdTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.enterprises>['tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.enterprises>['tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.enterprises>['tokens']['post']>[0]
            options?: Parameters<ReturnType<typeof client.enterprises>['tokens']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.enterprises(params).tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnterprisesIdOrganizationsKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['organizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/organizations', params, keyArgs] as const
}

export function useGetEnterprisesIdOrganizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['organizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdOrganizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesIdOrganizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprises>['organizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdOrganizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprises(params).organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEnterprisesIdOrganizationsKey() {
  return ['enterprises', '/enterprises/{id}/organizations', 'PUT'] as const
}

export function usePutEnterprisesIdOrganizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.enterprises>['organizations']['put']>[0]
        options: Parameters<ReturnType<typeof client.enterprises>['organizations']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEnterprisesIdOrganizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.enterprises>['organizations']['put']>[0]
        options: Parameters<ReturnType<typeof client.enterprises>['organizations']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.enterprises>['organizations']['put']>[0]
            options: Parameters<ReturnType<typeof client.enterprises>['organizations']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .enterprises(params)
          .organizations.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutEnterprisesIdMembersIdMemberLicensedKey() {
  return ['enterprises', '/enterprises/{id}/members/{idMember}/licensed', 'PUT'] as const
}

export function usePutEnterprisesIdMembersIdMemberLicensed<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEnterprisesIdMembersIdMemberLicensedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']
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
              ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .enterprises(params)
          .members(params2)
          .licensed.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutEnterprisesIdMembersIdMemberDeactivatedKey() {
  return ['enterprises', '/enterprises/{id}/members/{idMember}/deactivated', 'PUT'] as const
}

export function usePutEnterprisesIdMembersIdMemberDeactivated<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEnterprisesIdMembersIdMemberDeactivatedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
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
              ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .enterprises(params)
          .members(params2)
          .deactivated.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutEnterprisesIdAdminsIdMemberKey() {
  return ['enterprises', '/enterprises/{id}/admins/{idMember}', 'PUT'] as const
}

export function usePutEnterprisesIdAdminsIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['admins']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEnterprisesIdAdminsIdMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .enterprises(params)
          .admins(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEnterprisesIdAdminsIdMemberKey() {
  return ['enterprises', '/enterprises/{id}/admins/{idMember}', 'DELETE'] as const
}

export function useDeleteEnterprisesIdAdminsIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['admins']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEnterprisesIdAdminsIdMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']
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
              ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .enterprises(params)
          .admins(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEnterprisesIdOrganizationsIdOrgKey() {
  return ['enterprises', '/enterprises/{id}/organizations/{idOrg}', 'DELETE'] as const
}

export function useDeleteEnterprisesIdOrganizationsIdOrg<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['organizations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEnterprisesIdOrganizationsIdOrgKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']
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
              ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .enterprises(params)
          .organizations(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnterprisesIdOrganizationsBulkIdOrganizationsKey(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['organizations']['bulk']>[0],
) {
  return [
    'enterprises',
    '/enterprises/{id}/organizations/bulk/{idOrganizations}',
    params,
    params2,
  ] as const
}

export function useGetEnterprisesIdOrganizationsBulkIdOrganizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['organizations']['bulk']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdOrganizationsBulkIdOrganizationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enterprises(params)
          .organizations.bulk(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterprisesIdOrganizationsBulkIdOrganizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['organizations']['bulk']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterprisesIdOrganizationsBulkIdOrganizationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enterprises(params)
          .organizations.bulk(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLabelsIdKey(
  params: Parameters<typeof client.labels>[0],
  options?: Parameters<ReturnType<typeof client.labels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels/{id}', params, keyArgs] as const
}

export function useGetLabelsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLabelsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLabelsIdKey() {
  return ['labels', '/labels/{id}', 'PUT'] as const
}

export function usePutLabelsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.labels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLabelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.labels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.labels>['put']>[0]
            options?: Parameters<ReturnType<typeof client.labels>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.labels(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLabelsIdKey() {
  return ['labels', '/labels/{id}', 'DELETE'] as const
}

export function useDeleteLabelsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLabelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.labels(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutLabelsIdFieldKey() {
  return ['labels', '/labels/{id}/{field}', 'PUT'] as const
}

export function usePutLabelsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels>[0],
  params2: Parameters<ReturnType<typeof client.labels>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.labels>>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.labels>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLabelsIdFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.labels>>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.labels>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.labels>>['put']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.labels>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.labels(params)(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLabelsKey() {
  return ['labels', '/labels', 'POST'] as const
}

export function usePostLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.labels.post>[0]
      options: Parameters<typeof client.labels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.labels.post>[0]
        options: Parameters<typeof client.labels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.labels.post>[0]
            options: Parameters<typeof client.labels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListsIdKey(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{id}', params, keyArgs] as const
}

export function useGetListsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutListsIdKey() {
  return ['lists', '/lists/{id}', 'PUT'] as const
}

export function usePutListsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lists>['put']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutListsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lists>['put']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.lists>['put']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lists(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListsKey() {
  return ['lists', '/lists', 'POST'] as const
}

export function usePostLists<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.lists.post>[0]
      options: Parameters<typeof client.lists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.lists.post>[0]
        options: Parameters<typeof client.lists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.lists.post>[0]
            options: Parameters<typeof client.lists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListsIdArchiveAllCardsKey() {
  return ['lists', '/lists/{id}/archiveAllCards', 'POST'] as const
}

export function usePostListsIdArchiveAllCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['archiveAllCards']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['archiveAllCards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListsIdArchiveAllCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['archiveAllCards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .lists(params)
          .archiveAllCards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListsIdMoveAllCardsKey() {
  return ['lists', '/lists/{id}/moveAllCards', 'POST'] as const
}

export function usePostListsIdMoveAllCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['moveAllCards']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['moveAllCards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[0]
        options: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListsIdMoveAllCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['moveAllCards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[0]
        options: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[0]
            options: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lists(params).moveAllCards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutListsIdClosedKey() {
  return ['lists', '/lists/{id}/closed', 'PUT'] as const
}

export function usePutListsIdClosed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['closed']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['closed']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lists>['closed']['put']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['closed']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutListsIdClosedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['closed']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lists>['closed']['put']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['closed']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.lists>['closed']['put']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['closed']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lists(params).closed.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutListsIdIdBoardKey() {
  return ['lists', '/lists/{id}/idBoard', 'PUT'] as const
}

export function usePutListsIdIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['idBoard']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['idBoard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[0]
        options: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutListsIdIdBoardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['idBoard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[0]
        options: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[0]
            options: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lists(params).idBoard.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutListsIdFieldKey() {
  return ['lists', '/lists/{id}/{field}', 'PUT'] as const
}

export function usePutListsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.lists>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.lists>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutListsIdFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.lists>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.lists>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.lists>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.lists>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lists(params)(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListsIdActionsKey(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{id}/actions', params, keyArgs] as const
}

export function useGetListsIdActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['actions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsIdActionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsIdActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['actions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsIdActionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetListsIdBoardKey(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{id}/board', params, keyArgs] as const
}

export function useGetListsIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['board']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsIdBoardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).board.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['board']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsIdBoardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).board.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetListsIdCardsKey(params: Parameters<typeof client.lists>[0]) {
  return ['lists', '/lists/{id}/cards', params] as const
}

export function useGetListsIdCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['cards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListsIdCardsKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsIdCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['cards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListsIdCardsKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMembersIdKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}', params, keyArgs] as const
}

export function useGetMembersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMembersIdKey() {
  return ['members', '/members/{id}', 'PUT'] as const
}

export function usePutMembersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['put']>[0]
        options?: Parameters<ReturnType<typeof client.members>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMembersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['put']>[0]
        options?: Parameters<ReturnType<typeof client.members>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.members>['put']>[0]
            options?: Parameters<ReturnType<typeof client.members>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.members(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdFieldKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>>[0],
) {
  return ['members', '/members/{id}/{field}', params, params2] as const
}

export function useGetMembersIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.members>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.members>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMembersIdActionsKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/actions', params, keyArgs] as const
}

export function useGetMembersIdActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['actions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdActionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['actions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdActionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMembersIdBoardBackgroundsKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/boardBackgrounds', params, keyArgs] as const
}

export function useGetMembersIdBoardBackgrounds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdBoardBackgroundsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).boardBackgrounds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdBoardBackgrounds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdBoardBackgroundsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).boardBackgrounds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMembersIdBoardBackgroundsKey() {
  return ['members', '/members/{id}/boardBackgrounds', 'POST'] as const
}

export function usePostMembersIdBoardBackgrounds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMembersIdBoardBackgroundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[0]
            options: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .boardBackgrounds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdBoardBackgroundsIdBackgroundKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{id}/boardBackgrounds/{idBackground}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMembersIdBoardBackgroundsIdBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdBoardBackgroundsIdBackgroundKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .boardBackgrounds(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdBoardBackgroundsIdBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdBoardBackgroundsIdBackgroundKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .boardBackgrounds(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMembersIdBoardBackgroundsIdBackgroundKey() {
  return ['members', '/members/{id}/boardBackgrounds/{idBackground}', 'PUT'] as const
}

export function usePutMembersIdBoardBackgroundsIdBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMembersIdBoardBackgroundsIdBackgroundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']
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
              ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .boardBackgrounds(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMembersIdBoardBackgroundsIdBackgroundKey() {
  return ['members', '/members/{id}/boardBackgrounds/{idBackground}', 'DELETE'] as const
}

export function useDeleteMembersIdBoardBackgroundsIdBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMembersIdBoardBackgroundsIdBackgroundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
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
              ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .boardBackgrounds(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdBoardStarsKey(params: Parameters<typeof client.members>[0]) {
  return ['members', '/members/{id}/boardStars', params] as const
}

export function useGetMembersIdBoardStars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['boardStars']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdBoardStarsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).boardStars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdBoardStars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['boardStars']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdBoardStarsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).boardStars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMembersIdBoardStarsKey() {
  return ['members', '/members/{id}/boardStars', 'POST'] as const
}

export function usePostMembersIdBoardStars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMembersIdBoardStarsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[0]
            options: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.members(params).boardStars.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdBoardStarsIdStarKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
) {
  return ['members', '/members/{id}/boardStars/{idStar}', params, params2] as const
}

export function useGetMembersIdBoardStarsIdStar<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdBoardStarsIdStarKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).boardStars(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdBoardStarsIdStar<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdBoardStarsIdStarKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).boardStars(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMembersIdBoardStarsIdStarKey() {
  return ['members', '/members/{id}/boardStars/{idStar}', 'PUT'] as const
}

export function usePutMembersIdBoardStarsIdStar<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMembersIdBoardStarsIdStarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.members>['boardStars']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .boardStars(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMembersIdBoardStarsIdStarKey() {
  return ['members', '/members/{id}/boardStars/{idStar}', 'DELETE'] as const
}

export function useDeleteMembersIdBoardStarsIdStar<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMembersIdBoardStarsIdStarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']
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
              ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .boardStars(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdBoardsKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['boards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/boards', params, keyArgs] as const
}

export function useGetMembersIdBoards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['boards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdBoardsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).boards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdBoards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['boards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdBoardsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).boards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMembersIdBoardsInvitedKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['boardsInvited']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/boardsInvited', params, keyArgs] as const
}

export function useGetMembersIdBoardsInvited<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['boardsInvited']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdBoardsInvitedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).boardsInvited.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdBoardsInvited<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['boardsInvited']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdBoardsInvitedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).boardsInvited.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMembersIdCardsKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/cards', params, keyArgs] as const
}

export function useGetMembersIdCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['cards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCardsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['cards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCardsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMembersIdCustomBoardBackgroundsKey(
  params: Parameters<typeof client.members>[0],
) {
  return ['members', '/members/{id}/customBoardBackgrounds', params] as const
}

export function useGetMembersIdCustomBoardBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCustomBoardBackgroundsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .customBoardBackgrounds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdCustomBoardBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCustomBoardBackgroundsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .customBoardBackgrounds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMembersIdCustomBoardBackgroundsKey() {
  return ['members', '/members/{id}/customBoardBackgrounds', 'POST'] as const
}

export function usePostMembersIdCustomBoardBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMembersIdCustomBoardBackgroundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>[1]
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
              ReturnType<typeof client.members>['customBoardBackgrounds']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.members>['customBoardBackgrounds']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .customBoardBackgrounds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdCustomBoardBackgroundsIdBackgroundKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
) {
  return [
    'members',
    '/members/{id}/customBoardBackgrounds/{idBackground}',
    params,
    params2,
  ] as const
}

export function useGetMembersIdCustomBoardBackgroundsIdBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCustomBoardBackgroundsIdBackgroundKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .customBoardBackgrounds(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdCustomBoardBackgroundsIdBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCustomBoardBackgroundsIdBackgroundKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .customBoardBackgrounds(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMembersIdCustomBoardBackgroundsIdBackgroundKey() {
  return ['members', '/members/{id}/customBoardBackgrounds/{idBackground}', 'PUT'] as const
}

export function usePutMembersIdCustomBoardBackgroundsIdBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMembersIdCustomBoardBackgroundsIdBackgroundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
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
              ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .customBoardBackgrounds(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMembersIdCustomBoardBackgroundsIdBackgroundKey() {
  return ['members', '/members/{id}/customBoardBackgrounds/{idBackground}', 'DELETE'] as const
}

export function useDeleteMembersIdCustomBoardBackgroundsIdBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMembersIdCustomBoardBackgroundsIdBackgroundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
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
              ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .customBoardBackgrounds(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdCustomEmojiKey(params: Parameters<typeof client.members>[0]) {
  return ['members', '/members/{id}/customEmoji', params] as const
}

export function useGetMembersIdCustomEmoji<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['customEmoji']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCustomEmojiKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).customEmoji.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdCustomEmoji<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['customEmoji']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCustomEmojiKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).customEmoji.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMembersIdCustomEmojiKey() {
  return ['members', '/members/{id}/customEmoji', 'POST'] as const
}

export function usePostMembersIdCustomEmoji<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMembersIdCustomEmojiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[0]
            options: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.members(params).customEmoji.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdCustomEmojiIdEmojiKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customEmoji']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/customEmoji/{idEmoji}', params, params2, keyArgs] as const
}

export function useGetMembersIdCustomEmojiIdEmoji<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customEmoji']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCustomEmojiIdEmojiKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).customEmoji(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdCustomEmojiIdEmoji<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customEmoji']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCustomEmojiIdEmojiKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).customEmoji(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMembersIdCustomStickersKey(params: Parameters<typeof client.members>[0]) {
  return ['members', '/members/{id}/customStickers', params] as const
}

export function useGetMembersIdCustomStickers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['customStickers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCustomStickersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).customStickers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdCustomStickers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['customStickers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCustomStickersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).customStickers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMembersIdCustomStickersKey() {
  return ['members', '/members/{id}/customStickers', 'POST'] as const
}

export function usePostMembersIdCustomStickers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMembersIdCustomStickersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[0]
            options: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .customStickers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdCustomStickersIdStickerKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customStickers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/customStickers/{idSticker}', params, params2, keyArgs] as const
}

export function useGetMembersIdCustomStickersIdSticker<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customStickers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCustomStickersIdStickerKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .customStickers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdCustomStickersIdSticker<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customStickers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdCustomStickersIdStickerKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .customStickers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMembersIdCustomStickersIdStickerKey() {
  return ['members', '/members/{id}/customStickers/{idSticker}', 'DELETE'] as const
}

export function useDeleteMembersIdCustomStickersIdSticker<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customStickers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMembersIdCustomStickersIdStickerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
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
              ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .customStickers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdNotificationsKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['notifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/notifications', params, keyArgs] as const
}

export function useGetMembersIdNotifications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['notifications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdNotificationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdNotifications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['notifications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdNotificationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMembersIdOrganizationsKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['organizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/organizations', params, keyArgs] as const
}

export function useGetMembersIdOrganizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['organizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdOrganizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdOrganizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['organizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdOrganizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMembersIdOrganizationsInvitedKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['organizationsInvited']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/organizationsInvited', params, keyArgs] as const
}

export function useGetMembersIdOrganizationsInvited<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['organizationsInvited']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdOrganizationsInvitedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).organizationsInvited.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdOrganizationsInvited<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['organizationsInvited']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdOrganizationsInvitedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).organizationsInvited.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMembersIdSavedSearchesKey(params: Parameters<typeof client.members>[0]) {
  return ['members', '/members/{id}/savedSearches', params] as const
}

export function useGetMembersIdSavedSearches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['savedSearches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdSavedSearchesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).savedSearches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdSavedSearches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['savedSearches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdSavedSearchesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).savedSearches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMembersIdSavedSearchesKey() {
  return ['members', '/members/{id}/savedSearches', 'POST'] as const
}

export function usePostMembersIdSavedSearches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMembersIdSavedSearchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[0]
            options: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .savedSearches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdSavedSearchesIdSearchKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
) {
  return ['members', '/members/{id}/savedSearches/{idSearch}', params, params2] as const
}

export function useGetMembersIdSavedSearchesIdSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdSavedSearchesIdSearchKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .savedSearches(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdSavedSearchesIdSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdSavedSearchesIdSearchKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .savedSearches(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMembersIdSavedSearchesIdSearchKey() {
  return ['members', '/members/{id}/savedSearches/{idSearch}', 'PUT'] as const
}

export function usePutMembersIdSavedSearchesIdSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMembersIdSavedSearchesIdSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']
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
              ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .savedSearches(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMembersIdSavedSearchesIdSearchKey() {
  return ['members', '/members/{id}/savedSearches/{idSearch}', 'DELETE'] as const
}

export function useDeleteMembersIdSavedSearchesIdSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMembersIdSavedSearchesIdSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']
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
              ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .savedSearches(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdTokensKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/tokens', params, keyArgs] as const
}

export function useGetMembersIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdTokensKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdTokensKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.members(params).tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMembersIdAvatarKey() {
  return ['members', '/members/{id}/avatar', 'POST'] as const
}

export function usePostMembersIdAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['avatar']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['avatar']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['avatar']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['avatar']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMembersIdAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['avatar']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['avatar']['post']>[0]
        options: Parameters<ReturnType<typeof client.members>['avatar']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.members>['avatar']['post']>[0]
            options: Parameters<ReturnType<typeof client.members>['avatar']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.members(params).avatar.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMembersIdOneTimeMessagesDismissedKey() {
  return ['members', '/members/{id}/oneTimeMessagesDismissed', 'POST'] as const
}

export function usePostMembersIdOneTimeMessagesDismissed<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMembersIdOneTimeMessagesDismissedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']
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
              ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .oneTimeMessagesDismissed.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdNotificationChannelSettingsKey(
  params: Parameters<typeof client.members>[0],
) {
  return ['members', '/members/{id}/notificationChannelSettings', params] as const
}

export function useGetMembersIdNotificationChannelSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdNotificationChannelSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .notificationChannelSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdNotificationChannelSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdNotificationChannelSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .notificationChannelSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMembersIdNotificationChannelSettingsKey() {
  return ['members', '/members/{id}/notificationChannelSettings', 'PUT'] as const
}

export function usePutMembersIdNotificationChannelSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.members>['notificationChannelSettings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMembersIdNotificationChannelSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.members>['notificationChannelSettings']['put']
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
              ReturnType<typeof client.members>['notificationChannelSettings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.members>['notificationChannelSettings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .notificationChannelSettings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembersIdNotificationChannelSettingsChannelKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']>[0],
) {
  return [
    'members',
    '/members/{id}/notificationChannelSettings/{channel}',
    params,
    params2,
  ] as const
}

export function useGetMembersIdNotificationChannelSettingsChannel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdNotificationChannelSettingsChannelKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .notificationChannelSettings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembersIdNotificationChannelSettingsChannel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembersIdNotificationChannelSettingsChannelKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .members(params)
          .notificationChannelSettings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMembersIdNotificationChannelSettingsChannelKey() {
  return ['members', '/members/{id}/notificationChannelSettings/{channel}', 'PUT'] as const
}

export function usePutMembersIdNotificationChannelSettingsChannel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMembersIdNotificationChannelSettingsChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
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
              ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .notificationChannelSettings(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMembersIdNotificationChannelSettingsChannelBlockedKeysKey() {
  return [
    'members',
    '/members/{id}/notificationChannelSettings/{channel}/{blockedKeys}',
    'PUT',
  ] as const
}

export function usePutMembersIdNotificationChannelSettingsChannelBlockedKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMembersIdNotificationChannelSettingsChannelBlockedKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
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
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .members(params)
          .notificationChannelSettings(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationsIdKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}', params, keyArgs] as const
}

export function useGetNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNotificationsIdKey() {
  return ['notifications', '/notifications/{id}', 'PUT'] as const
}

export function usePutNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notifications>['put']>[0]
        options?: Parameters<ReturnType<typeof client.notifications>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNotificationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notifications>['put']>[0]
        options?: Parameters<ReturnType<typeof client.notifications>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.notifications>['put']>[0]
            options?: Parameters<ReturnType<typeof client.notifications>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationsIdFieldKey(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>>[0],
) {
  return ['notifications', '/notifications/{id}/{field}', params, params2] as const
}

export function useGetNotificationsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.notifications>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.notifications>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationsAllReadKey() {
  return ['notifications', '/notifications/all/read', 'POST'] as const
}

export function usePostNotificationsAllRead<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.all.read.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.all.read.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.notifications.all.read.post>[0]
      options?: Parameters<typeof client.notifications.all.read.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationsAllReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.notifications.all.read.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.notifications.all.read.post>[0]
        options?: Parameters<typeof client.notifications.all.read.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.notifications.all.read.post>[0]
            options?: Parameters<typeof client.notifications.all.read.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications.all.read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutNotificationsIdUnreadKey() {
  return ['notifications', '/notifications/{id}/unread', 'PUT'] as const
}

export function usePutNotificationsIdUnread<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['unread']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['unread']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[0]
        options?: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNotificationsIdUnreadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['unread']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[0]
        options?: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[0]
            options?: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications(params).unread.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationsIdBoardKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}/board', params, keyArgs] as const
}

export function useGetNotificationsIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['board']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdBoardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).board.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['board']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdBoardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).board.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationsIdCardKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['card']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}/card', params, keyArgs] as const
}

export function useGetNotificationsIdCard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['card']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdCardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).card.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsIdCard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['card']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdCardKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).card.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationsIdListKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}/list', params, keyArgs] as const
}

export function useGetNotificationsIdList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['list']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdListKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsIdList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['list']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdListKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationsIdMemberKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}/member', params, keyArgs] as const
}

export function useGetNotificationsIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['member']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdMemberKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).member.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['member']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdMemberKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).member.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationsIdMemberCreatorKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['memberCreator']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}/memberCreator', params, keyArgs] as const
}

export function useGetNotificationsIdMemberCreator<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['memberCreator']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdMemberCreatorKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).memberCreator.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsIdMemberCreator<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['memberCreator']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdMemberCreatorKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).memberCreator.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationsIdOrganizationKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['organization']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}/organization', params, keyArgs] as const
}

export function useGetNotificationsIdOrganization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['organization']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdOrganizationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsIdOrganization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications>['organization']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsIdOrganizationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications(params).organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsKey() {
  return ['organizations', '/organizations', 'POST'] as const
}

export function usePostOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.organizations.post>[0]
      options: Parameters<typeof client.organizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.organizations.post>[0]
        options: Parameters<typeof client.organizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.organizations.post>[0]
            options: Parameters<typeof client.organizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsIdKey(params: Parameters<typeof client.organizations>[0]) {
  return ['organizations', '/organizations/{id}', params] as const
}

export function useGetOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganizationsIdKey() {
  return ['organizations', '/organizations/{id}', 'PUT'] as const
}

export function usePutOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsIdKey() {
  return ['organizations', '/organizations/{id}', 'DELETE'] as const
}

export function useDeleteOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsIdFieldKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>>[0],
) {
  return ['organizations', '/organizations/{id}/{field}', params, params2] as const
}

export function useGetOrganizationsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsIdActionsKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{id}/actions', params] as const
}

export function useGetOrganizationsIdActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['actions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdActionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsIdActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['actions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdActionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsIdBoardsKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['boards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/boards', params, keyArgs] as const
}

export function useGetOrganizationsIdBoards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['boards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdBoardsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).boards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsIdBoards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['boards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdBoardsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).boards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsIdExportsKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{id}/exports', params] as const
}

export function useGetOrganizationsIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['exports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdExportsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).exports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['exports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdExportsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).exports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsIdExportsKey() {
  return ['organizations', '/organizations/{id}/exports', 'POST'] as const
}

export function usePostOrganizationsIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['exports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['exports']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsIdExportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['exports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['exports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations>['exports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['exports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .exports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsIdMembersKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{id}/members', params] as const
}

export function useGetOrganizationsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganizationsIdMembersKey() {
  return ['organizations', '/organizations/{id}/members', 'PUT'] as const
}

export function usePutOrganizationsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['members']['put']>[0]
        options: Parameters<ReturnType<typeof client.organizations>['members']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['members']['put']>[0]
        options: Parameters<ReturnType<typeof client.organizations>['members']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations>['members']['put']>[0]
            options: Parameters<ReturnType<typeof client.organizations>['members']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .members.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsIdMembershipsKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/memberships', params, keyArgs] as const
}

export function useGetOrganizationsIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsIdMembershipsIdMembershipKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{id}/memberships/{idMembership}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOrganizationsIdMembershipsIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdMembershipsIdMembershipKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .memberships(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsIdMembershipsIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdMembershipsIdMembershipKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .memberships(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsIdPluginDataKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{id}/pluginData', params] as const
}

export function useGetOrganizationsIdPluginData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['pluginData']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['pluginData']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['pluginData']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdPluginDataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['pluginData']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).pluginData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsIdPluginData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['pluginData']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['pluginData']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['pluginData']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdPluginDataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['pluginData']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).pluginData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsIdTagsKey(params: Parameters<typeof client.organizations>[0]) {
  return ['organizations', '/organizations/{id}/tags', params] as const
}

export function useGetOrganizationsIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsIdTagsKey() {
  return ['organizations', '/organizations/{id}/tags', 'POST'] as const
}

export function usePostOrganizationsIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsIdTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations(params).tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganizationsIdMembersIdMemberKey() {
  return ['organizations', '/organizations/{id}/members/{idMember}', 'PUT'] as const
}

export function usePutOrganizationsIdMembersIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsIdMembersIdMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['put']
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
              ReturnType<ReturnType<typeof client.organizations>['members']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .members(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsIdMembersIdMemberKey() {
  return ['organizations', '/organizations/{id}/members/{idMember}', 'DELETE'] as const
}

export function useDeleteOrganizationsIdMembersIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsIdMembersIdMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganizationsIdMembersIdMemberDeactivatedKey() {
  return ['organizations', '/organizations/{id}/members/{idMember}/deactivated', 'PUT'] as const
}

export function usePutOrganizationsIdMembersIdMemberDeactivated<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsIdMembersIdMemberDeactivatedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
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
              ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .members(params2)
          .deactivated.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsIdLogoKey() {
  return ['organizations', '/organizations/{id}/logo', 'POST'] as const
}

export function usePostOrganizationsIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsIdLogoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations(params).logo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsIdLogoKey() {
  return ['organizations', '/organizations/{id}/logo', 'DELETE'] as const
}

export function useDeleteOrganizationsIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsIdLogoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .logo.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsIdMembersIdMemberAllKey() {
  return ['organizations', '/organizations/{id}/members/{idMember}/all', 'DELETE'] as const
}

export function useDeleteOrganizationsIdMembersIdMemberAll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsIdMembersIdMemberAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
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
              ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .members(params2)
          .all.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsIdPrefsAssociatedDomainKey() {
  return ['organizations', '/organizations/{id}/prefs/associatedDomain', 'DELETE'] as const
}

export function useDeleteOrganizationsIdPrefsAssociatedDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsIdPrefsAssociatedDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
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
              ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .prefs.associatedDomain.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsIdPrefsOrgInviteRestrictKey() {
  return ['organizations', '/organizations/{id}/prefs/orgInviteRestrict', 'DELETE'] as const
}

export function useDeleteOrganizationsIdPrefsOrgInviteRestrict<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsIdPrefsOrgInviteRestrictKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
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
              ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .prefs.orgInviteRestrict.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsIdTagsIdTagKey() {
  return ['organizations', '/organizations/{id}/tags/{idTag}', 'DELETE'] as const
}

export function useDeleteOrganizationsIdTagsIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsIdTagsIdTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']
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
              ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .tags(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsIdNewBillableGuestsIdBoardKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['newBillableGuests']>[0],
) {
  return [
    'organizations',
    '/organizations/{id}/newBillableGuests/{idBoard}',
    params,
    params2,
  ] as const
}

export function useGetOrganizationsIdNewBillableGuestsIdBoard<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['newBillableGuests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdNewBillableGuestsIdBoardKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .newBillableGuests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsIdNewBillableGuestsIdBoard<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['newBillableGuests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsIdNewBillableGuestsIdBoardKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .newBillableGuests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPluginsIdIndexKey(params: Parameters<typeof client.plugins>[0]) {
  return ['plugins', '/plugins/{id}/', params] as const
}

export function useGetPluginsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plugins>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPluginsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plugins(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPluginsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plugins>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPluginsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plugins(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPluginsIdIndexKey() {
  return ['plugins', '/plugins/{id}/', 'PUT'] as const
}

export function usePutPluginsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.plugins>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plugins>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.plugins>['put']>[0]
        options?: Parameters<ReturnType<typeof client.plugins>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPluginsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plugins>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.plugins>['put']>[0]
        options?: Parameters<ReturnType<typeof client.plugins>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.plugins>['put']>[0]
            options?: Parameters<ReturnType<typeof client.plugins>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.plugins(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPluginsIdPluginListingsKey() {
  return ['plugins', '/plugins/{idPlugin}/listings', 'POST'] as const
}

export function usePostPluginsIdPluginListings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['listings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plugins>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plugins>['listings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plugins>['listings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.plugins>['listings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPluginsIdPluginListingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plugins>['listings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plugins>['listings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.plugins>['listings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.plugins>['listings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.plugins>['listings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.plugins(params).listings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPluginsIdComplianceMemberPrivacyKey(
  params: Parameters<typeof client.plugins>[0],
) {
  return ['plugins', '/plugins/{id}/compliance/memberPrivacy', params] as const
}

export function useGetPluginsIdComplianceMemberPrivacy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPluginsIdComplianceMemberPrivacyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .plugins(params)
          .compliance.memberPrivacy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPluginsIdComplianceMemberPrivacy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPluginsIdComplianceMemberPrivacyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .plugins(params)
          .compliance.memberPrivacy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPluginsIdPluginListingsIdListingKey() {
  return ['plugins', '/plugins/{idPlugin}/listings/{idListing}', 'PUT'] as const
}

export function usePutPluginsIdPluginListingsIdListing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plugins>[0],
  params2: Parameters<ReturnType<typeof client.plugins>['listings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPluginsIdPluginListingsIdListingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.plugins>['listings']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .plugins(params)
          .listings(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSearchKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function useGetSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchMembersIndexKey(
  options: Parameters<typeof client.search.members.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/members/', keyArgs] as const
}

export function useGetSearchMembersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.search.members.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.members.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchMembersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchMembersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.search.members.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.members.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchMembersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTokensTokenKey(
  params: Parameters<typeof client.tokens>[0],
  options?: Parameters<ReturnType<typeof client.tokens>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}', params, keyArgs] as const
}

export function useGetTokensToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensTokenKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTokensToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensTokenKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTokensTokenMemberKey(
  params: Parameters<typeof client.tokens>[0],
  options?: Parameters<ReturnType<typeof client.tokens>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}/member', params, keyArgs] as const
}

export function useGetTokensTokenMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tokens>['member']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensTokenMemberKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tokens(params).member.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTokensTokenMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tokens>['member']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensTokenMemberKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tokens(params).member.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTokensTokenWebhooksKey(params: Parameters<typeof client.tokens>[0]) {
  return ['tokens', '/tokens/{token}/webhooks', params] as const
}

export function useGetTokensTokenWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tokens>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensTokenWebhooksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tokens(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTokensTokenWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tokens>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensTokenWebhooksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tokens(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTokensTokenWebhooksKey() {
  return ['tokens', '/tokens/{token}/webhooks', 'POST'] as const
}

export function usePostTokensTokenWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[0]
        options: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTokensTokenWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[0]
        options: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[0]
            options: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tokens(params).webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTokensTokenWebhooksIdWebhookKey(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
) {
  return ['tokens', '/tokens/{token}/webhooks/{idWebhook}', params, params2] as const
}

export function useGetTokensTokenWebhooksIdWebhook<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensTokenWebhooksIdWebhookKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tokens(params).webhooks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTokensTokenWebhooksIdWebhook<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensTokenWebhooksIdWebhookKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tokens(params).webhooks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTokensTokenWebhooksIdWebhookKey() {
  return ['tokens', '/tokens/{token}/webhooks/{idWebhook}', 'PUT'] as const
}

export function usePutTokensTokenWebhooksIdWebhook<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTokensTokenWebhooksIdWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tokens(params)
          .webhooks(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTokensTokenWebhooksIdWebhookKey() {
  return ['tokens', '/tokens/{token}/webhooks/{idWebhook}', 'DELETE'] as const
}

export function useDeleteTokensTokenWebhooksIdWebhook<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTokensTokenWebhooksIdWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tokens(params)
          .webhooks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTokensTokenIndexKey() {
  return ['tokens', '/tokens/{token}/', 'DELETE'] as const
}

export function useDeleteTokensTokenIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tokens>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTokensTokenIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tokens>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tokens>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tokens>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tokens(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksIndexKey() {
  return ['webhooks', '/webhooks/', 'POST'] as const
}

export function usePostWebhooksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.webhooks.post>[0]
      options: Parameters<typeof client.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.webhooks.post>[0]
        options: Parameters<typeof client.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.webhooks.post>[0]
            options: Parameters<typeof client.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksIdKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{id}', params] as const
}

export function useGetWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebhooksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebhooksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWebhooksIdKey() {
  return ['webhooks', '/webhooks/{id}', 'PUT'] as const
}

export function usePutWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhooksIdKey() {
  return ['webhooks', '/webhooks/{id}', 'DELETE'] as const
}

export function useDeleteWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksIdFieldKey(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
) {
  return ['webhooks', '/webhooks/{id}/{field}', params, params2] as const
}

export function useGetWebhooksIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksIdFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
