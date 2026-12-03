import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGmailKey() {
  return ['gmail'] as const
}

export function getGetGmailV1UsersUserIdDraftsKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gmail', '/gmail/v1/users/{userId}/drafts', params, keyArgs] as const
}

export function useGetGmailV1UsersUserIdDrafts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdDraftsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).drafts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdDrafts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdDraftsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).drafts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdDraftsKey() {
  return ['gmail', '/gmail/v1/users/{userId}/drafts', 'POST'] as const
}

export function usePostGmailV1UsersUserIdDrafts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdDraftsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .drafts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdDraftsSendKey() {
  return ['gmail', '/gmail/v1/users/{userId}/drafts/send', 'POST'] as const
}

export function usePostGmailV1UsersUserIdDraftsSend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdDraftsSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .drafts.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdDraftsIdKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gmail', '/gmail/v1/users/{userId}/drafts/{id}', params, params2, keyArgs] as const
}

export function useGetGmailV1UsersUserIdDraftsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdDraftsIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .drafts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdDraftsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdDraftsIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .drafts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGmailV1UsersUserIdDraftsIdKey() {
  return ['gmail', '/gmail/v1/users/{userId}/drafts/{id}', 'PUT'] as const
}

export function usePutGmailV1UsersUserIdDraftsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGmailV1UsersUserIdDraftsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .drafts(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGmailV1UsersUserIdDraftsIdKey() {
  return ['gmail', '/gmail/v1/users/{userId}/drafts/{id}', 'DELETE'] as const
}

export function useDeleteGmailV1UsersUserIdDraftsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGmailV1UsersUserIdDraftsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .drafts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdHistoryKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gmail', '/gmail/v1/users/{userId}/history', params, keyArgs] as const
}

export function useGetGmailV1UsersUserIdHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdLabelsKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
) {
  return ['gmail', '/gmail/v1/users/{userId}/labels', params] as const
}

export function useGetGmailV1UsersUserIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdLabelsKey() {
  return ['gmail', '/gmail/v1/users/{userId}/labels', 'POST'] as const
}

export function usePostGmailV1UsersUserIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdLabelsIdKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0],
) {
  return ['gmail', '/gmail/v1/users/{userId}/labels/{id}', params, params2] as const
}

export function useGetGmailV1UsersUserIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdLabelsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .labels(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdLabelsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .labels(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGmailV1UsersUserIdLabelsIdKey() {
  return ['gmail', '/gmail/v1/users/{userId}/labels/{id}', 'PUT'] as const
}

export function usePutGmailV1UsersUserIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGmailV1UsersUserIdLabelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .labels(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGmailV1UsersUserIdLabelsIdKey() {
  return ['gmail', '/gmail/v1/users/{userId}/labels/{id}', 'DELETE'] as const
}

export function useDeleteGmailV1UsersUserIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGmailV1UsersUserIdLabelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .labels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGmailV1UsersUserIdLabelsIdKey() {
  return ['gmail', '/gmail/v1/users/{userId}/labels/{id}', 'PATCH'] as const
}

export function usePatchGmailV1UsersUserIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGmailV1UsersUserIdLabelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .labels(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdMessagesKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gmail', '/gmail/v1/users/{userId}/messages', params, keyArgs] as const
}

export function useGetGmailV1UsersUserIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdMessagesKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages', 'POST'] as const
}

export function usePostGmailV1UsersUserIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdMessagesBatchDeleteKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/batchDelete', 'POST'] as const
}

export function usePostGmailV1UsersUserIdMessagesBatchDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdMessagesBatchDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']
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
              ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .messages.batchDelete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdMessagesBatchModifyKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/batchModify', 'POST'] as const
}

export function usePostGmailV1UsersUserIdMessagesBatchModify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdMessagesBatchModifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']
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
              ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .messages.batchModify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdMessagesImportKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/import', 'POST'] as const
}

export function usePostGmailV1UsersUserIdMessagesImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdMessagesImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']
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
              ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .messages.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdMessagesSendKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/send', 'POST'] as const
}

export function usePostGmailV1UsersUserIdMessagesSend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdMessagesSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']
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
              ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .messages.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdMessagesIdKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gmail', '/gmail/v1/users/{userId}/messages/{id}', params, params2, keyArgs] as const
}

export function useGetGmailV1UsersUserIdMessagesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdMessagesIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .messages(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdMessagesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdMessagesIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .messages(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGmailV1UsersUserIdMessagesIdKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/{id}', 'DELETE'] as const
}

export function useDeleteGmailV1UsersUserIdMessagesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGmailV1UsersUserIdMessagesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .messages(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdMessagesIdModifyKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/{id}/modify', 'POST'] as const
}

export function usePostGmailV1UsersUserIdMessagesIdModify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdMessagesIdModifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .messages(params2)
          .modify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdMessagesIdTrashKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/{id}/trash', 'POST'] as const
}

export function usePostGmailV1UsersUserIdMessagesIdTrash<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdMessagesIdTrashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .messages(params2)
          .trash.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdMessagesIdUntrashKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/{id}/untrash', 'POST'] as const
}

export function usePostGmailV1UsersUserIdMessagesIdUntrash<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdMessagesIdUntrashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .messages(params2)
          .untrash.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdMessagesMessageIdAttachmentsIdKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
  >[0],
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/messages/{messageId}/attachments/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetGmailV1UsersUserIdMessagesMessageIdAttachmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdMessagesMessageIdAttachmentsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .messages(params2)
          .attachments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdMessagesMessageIdAttachmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdMessagesMessageIdAttachmentsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .messages(params2)
          .attachments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdProfileKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
) {
  return ['gmail', '/gmail/v1/users/{userId}/profile', params] as const
}

export function useGetGmailV1UsersUserIdProfile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['profile']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['profile']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['profile']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdProfileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['profile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdProfile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['profile']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['profile']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['profile']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdProfileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['profile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsAutoForwardingKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/autoForwarding', params] as const
}

export function useGetGmailV1UsersUserIdSettingsAutoForwarding<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsAutoForwardingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.autoForwarding.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsAutoForwarding<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsAutoForwardingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.autoForwarding.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGmailV1UsersUserIdSettingsAutoForwardingKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/autoForwarding', 'PUT'] as const
}

export function usePutGmailV1UsersUserIdSettingsAutoForwarding<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGmailV1UsersUserIdSettingsAutoForwardingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']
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
              ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.autoForwarding.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsCseIdentitiesKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: Parameters<
    ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gmail', '/gmail/v1/users/{userId}/settings/cse/identities', params, keyArgs] as const
}

export function useGetGmailV1UsersUserIdSettingsCseIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsCseIdentitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.cse.identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsCseIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsCseIdentitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.cse.identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdSettingsCseIdentitiesKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/cse/identities', 'POST'] as const
}

export function usePostGmailV1UsersUserIdSettingsCseIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdSettingsCseIdentitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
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
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.cse.identities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>[0],
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/cse/identities/{cseEmailAddress}',
    params,
    params2,
  ] as const
}

export function useGetGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.cse.identities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.cse.identities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressKey() {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/cse/identities/{cseEmailAddress}',
    'DELETE',
  ] as const
}

export function useDeleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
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
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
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
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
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
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.cse.identities(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddressKey() {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/cse/identities/{emailAddress}',
    'PATCH',
  ] as const
}

export function usePatchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
          >['patch']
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
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.cse.identities(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsCseKeypairsKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: Parameters<
    ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gmail', '/gmail/v1/users/{userId}/settings/cse/keypairs', params, keyArgs] as const
}

export function useGetGmailV1UsersUserIdSettingsCseKeypairs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsCseKeypairsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.cse.keypairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsCseKeypairs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsCseKeypairsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.cse.keypairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdSettingsCseKeypairsKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/cse/keypairs', 'POST'] as const
}

export function usePostGmailV1UsersUserIdSettingsCseKeypairs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdSettingsCseKeypairsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']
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
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.cse.keypairs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>[0],
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/cse/keypairs/{keyPairId}',
    params,
    params2,
  ] as const
}

export function useGetGmailV1UsersUserIdSettingsCseKeypairsKeyPairId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.cse.keypairs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsCseKeypairsKeyPairId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.cse.keypairs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsDelegatesKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/delegates', params] as const
}

export function useGetGmailV1UsersUserIdSettingsDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsDelegatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.delegates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsDelegatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.delegates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdSettingsDelegatesKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/delegates', 'POST'] as const
}

export function usePostGmailV1UsersUserIdSettingsDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdSettingsDelegatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']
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
              ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.delegates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsDelegatesDelegateEmailKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>[0],
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/delegates/{delegateEmail}',
    params,
    params2,
  ] as const
}

export function useGetGmailV1UsersUserIdSettingsDelegatesDelegateEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsDelegatesDelegateEmailKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.delegates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsDelegatesDelegateEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsDelegatesDelegateEmailKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.delegates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGmailV1UsersUserIdSettingsDelegatesDelegateEmailKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/delegates/{delegateEmail}', 'DELETE'] as const
}

export function useDeleteGmailV1UsersUserIdSettingsDelegatesDelegateEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGmailV1UsersUserIdSettingsDelegatesDelegateEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['delete']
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
                ReturnType<typeof client.gmail.v1.users>['settings']['delegates']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['delegates']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.delegates(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsFiltersKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/filters', params] as const
}

export function useGetGmailV1UsersUserIdSettingsFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsFiltersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsFiltersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdSettingsFiltersKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/filters', 'POST'] as const
}

export function usePostGmailV1UsersUserIdSettingsFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdSettingsFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']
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
              ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.filters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsFiltersIdKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>[0],
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/filters/{id}', params, params2] as const
}

export function useGetGmailV1UsersUserIdSettingsFiltersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsFiltersIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.filters(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsFiltersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsFiltersIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.filters(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGmailV1UsersUserIdSettingsFiltersIdKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/filters/{id}', 'DELETE'] as const
}

export function useDeleteGmailV1UsersUserIdSettingsFiltersId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGmailV1UsersUserIdSettingsFiltersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.filters(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsForwardingAddressesKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/forwardingAddresses', params] as const
}

export function useGetGmailV1UsersUserIdSettingsForwardingAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsForwardingAddressesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.forwardingAddresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsForwardingAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsForwardingAddressesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.forwardingAddresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdSettingsForwardingAddressesKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/forwardingAddresses', 'POST'] as const
}

export function usePostGmailV1UsersUserIdSettingsForwardingAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdSettingsForwardingAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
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
              ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.forwardingAddresses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<
    ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
  >[0],
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/forwardingAddresses/{forwardingEmail}',
    params,
    params2,
  ] as const
}

export function useGetGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<
    ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.forwardingAddresses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<
    ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.forwardingAddresses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailKey() {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/forwardingAddresses/{forwardingEmail}',
    'DELETE',
  ] as const
}

export function useDeleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<
    ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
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
            ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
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
            ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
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
                ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.forwardingAddresses(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsImapKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/imap', params] as const
}

export function useGetGmailV1UsersUserIdSettingsImap<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsImapKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).settings.imap.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsImap<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsImapKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).settings.imap.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGmailV1UsersUserIdSettingsImapKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/imap', 'PUT'] as const
}

export function usePutGmailV1UsersUserIdSettingsImap<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGmailV1UsersUserIdSettingsImapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.imap.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsLanguageKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/language', params] as const
}

export function useGetGmailV1UsersUserIdSettingsLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsLanguageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.language.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsLanguageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.language.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGmailV1UsersUserIdSettingsLanguageKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/language', 'PUT'] as const
}

export function usePutGmailV1UsersUserIdSettingsLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGmailV1UsersUserIdSettingsLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']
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
              ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.language.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsPopKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/pop', params] as const
}

export function useGetGmailV1UsersUserIdSettingsPop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsPopKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).settings.pop.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsPop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsPopKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).settings.pop.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGmailV1UsersUserIdSettingsPopKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/pop', 'PUT'] as const
}

export function usePutGmailV1UsersUserIdSettingsPop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGmailV1UsersUserIdSettingsPopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.pop.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsSendAsKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/sendAs', params] as const
}

export function useGetGmailV1UsersUserIdSettingsSendAs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsSendAsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsSendAs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsSendAsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdSettingsSendAsKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/sendAs', 'POST'] as const
}

export function usePostGmailV1UsersUserIdSettingsSendAs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdSettingsSendAsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']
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
              ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsSendAsSendAsEmailKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}',
    params,
    params2,
  ] as const
}

export function useGetGmailV1UsersUserIdSettingsSendAsSendAsEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsSendAsSendAsEmailKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsSendAsSendAsEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsSendAsSendAsEmailKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGmailV1UsersUserIdSettingsSendAsSendAsEmailKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}', 'PUT'] as const
}

export function usePutGmailV1UsersUserIdSettingsSendAsSendAsEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGmailV1UsersUserIdSettingsSendAsSendAsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}', 'DELETE'] as const
}

export function useDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGmailV1UsersUserIdSettingsSendAsSendAsEmailKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}', 'PATCH'] as const
}

export function usePatchGmailV1UsersUserIdSettingsSendAsSendAsEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGmailV1UsersUserIdSettingsSendAsSendAsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo',
    params,
    params2,
  ] as const
}

export function useGetGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
        >['smimeInfo']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
            >['smimeInfo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
            >['smimeInfo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs(params2)
          .smimeInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
        >['smimeInfo']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
            >['smimeInfo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
            >['smimeInfo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs(params2)
          .smimeInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoKey() {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo',
    'POST',
  ] as const
}

export function usePostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
        >['smimeInfo']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
            >['smimeInfo']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
          >['smimeInfo']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
          >['smimeInfo']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
            >['smimeInfo']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
          >['smimeInfo']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
          >['smimeInfo']['post']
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
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['smimeInfo']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['smimeInfo']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs(params2)
          .smimeInfo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
  >[0],
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['smimeInfo']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdKey(params, params2, params3)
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
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['smimeInfo']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs(params2)
          .smimeInfo(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['smimeInfo']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdKey(params, params2, params3)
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
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['smimeInfo']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs(params2)
          .smimeInfo(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdKey() {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo/{id}',
    'DELETE',
  ] as const
}

export function useDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['smimeInfo']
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
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['smimeInfo']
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
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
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
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                >['smimeInfo']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                >['smimeInfo']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs(params2)
          .smimeInfo(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefaultKey() {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo/{id}/setDefault',
    'POST',
  ] as const
}

export function usePostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefault<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['setDefault']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['smimeInfo']
            >['setDefault']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
          >['setDefault']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
          >['setDefault']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['smimeInfo']
            >['setDefault']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
          >['setDefault']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
          >['setDefault']['post']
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
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                >['smimeInfo']
              >['setDefault']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                >['smimeInfo']
              >['setDefault']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs(params2)
          .smimeInfo(params3)
          .setDefault.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailVerifyKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/verify', 'POST'] as const
}

export function usePostGmailV1UsersUserIdSettingsSendAsSendAsEmailVerify<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['verify']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
            >['verify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
          >['verify']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
          >['verify']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
            >['verify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
          >['verify']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
          >['verify']['post']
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
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['verify']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['verify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.sendAs(params2)
          .verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdSettingsVacationKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/vacation', params] as const
}

export function useGetGmailV1UsersUserIdSettingsVacation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsVacationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.vacation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdSettingsVacation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdSettingsVacationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.vacation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGmailV1UsersUserIdSettingsVacationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/vacation', 'PUT'] as const
}

export function usePutGmailV1UsersUserIdSettingsVacation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGmailV1UsersUserIdSettingsVacationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']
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
              ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .settings.vacation.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdStopKey() {
  return ['gmail', '/gmail/v1/users/{userId}/stop', 'POST'] as const
}

export function usePostGmailV1UsersUserIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.gmail.v1.users>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.gmail.v1.users>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.gmail.v1.users>['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gmail.v1.users>['stop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1.users(params).stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdThreadsKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['threads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gmail', '/gmail/v1/users/{userId}/threads', params, keyArgs] as const
}

export function useGetGmailV1UsersUserIdThreads<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['threads']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdThreadsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).threads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdThreads<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['threads']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdThreadsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1.users(params).threads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGmailV1UsersUserIdThreadsIdKey(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gmail', '/gmail/v1/users/{userId}/threads/{id}', params, params2, keyArgs] as const
}

export function useGetGmailV1UsersUserIdThreadsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdThreadsIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .threads(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGmailV1UsersUserIdThreadsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGmailV1UsersUserIdThreadsIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .threads(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGmailV1UsersUserIdThreadsIdKey() {
  return ['gmail', '/gmail/v1/users/{userId}/threads/{id}', 'DELETE'] as const
}

export function useDeleteGmailV1UsersUserIdThreadsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGmailV1UsersUserIdThreadsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .threads(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdThreadsIdModifyKey() {
  return ['gmail', '/gmail/v1/users/{userId}/threads/{id}/modify', 'POST'] as const
}

export function usePostGmailV1UsersUserIdThreadsIdModify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdThreadsIdModifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .threads(params2)
          .modify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdThreadsIdTrashKey() {
  return ['gmail', '/gmail/v1/users/{userId}/threads/{id}/trash', 'POST'] as const
}

export function usePostGmailV1UsersUserIdThreadsIdTrash<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdThreadsIdTrashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .threads(params2)
          .trash.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdThreadsIdUntrashKey() {
  return ['gmail', '/gmail/v1/users/{userId}/threads/{id}/untrash', 'POST'] as const
}

export function usePostGmailV1UsersUserIdThreadsIdUntrash<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdThreadsIdUntrashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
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
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .threads(params2)
          .untrash.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGmailV1UsersUserIdWatchKey() {
  return ['gmail', '/gmail/v1/users/{userId}/watch', 'POST'] as const
}

export function usePostGmailV1UsersUserIdWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['watch']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gmail.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['watch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['watch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['watch']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGmailV1UsersUserIdWatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['watch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gmail.v1.users>['watch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gmail.v1.users>['watch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['watch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gmail.v1.users>['watch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gmail.v1
          .users(params)
          .watch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
