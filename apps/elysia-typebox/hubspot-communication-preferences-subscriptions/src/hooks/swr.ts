import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCommunicationPreferencesKey() {
  return ['communication-preferences'] as const
}

export function getGetCommunicationPreferences202609DefinitionsKey(
  options?: Parameters<
    (typeof client)['communication-preferences']['2026-09']['definitions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/definitions',
    keyArgs,
  ] as const
}

export function useGetCommunicationPreferences202609Definitions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['communication-preferences']['2026-09']['definitions']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['definitions']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['communication-preferences']['2026-09']['definitions']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommunicationPreferences202609DefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['communication-preferences']['2026-09']['definitions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['communication-preferences']['2026-09'].definitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommunicationPreferences202609Definitions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['communication-preferences']['2026-09']['definitions']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['definitions']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['communication-preferences']['2026-09']['definitions']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommunicationPreferences202609DefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['communication-preferences']['2026-09']['definitions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['communication-preferences']['2026-09'].definitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommunicationPreferences202609StatusesBatchReadKey() {
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/batch/read',
    'POST',
  ] as const
}

export function usePostCommunicationPreferences202609StatusesBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
      >[0]
      options: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommunicationPreferences202609StatusesBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
        >[0]
        options: Parameters<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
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
              (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
            >[0]
            options: Parameters<
              (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['communication-preferences'][
          '2026-09'
        ].statuses.batch.read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommunicationPreferences202609StatusesBatchUnsubscribeAllKey() {
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all',
    'POST',
  ] as const
}

export function usePostCommunicationPreferences202609StatusesBatchUnsubscribeAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
      >[0]
      options: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommunicationPreferences202609StatusesBatchUnsubscribeAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
        >[0]
        options: Parameters<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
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
              (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
            >[0]
            options: Parameters<
              (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['communication-preferences']['2026-09'].statuses.batch[
          'unsubscribe-all'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommunicationPreferences202609StatusesBatchUnsubscribeAllReadKey() {
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all/read',
    'POST',
  ] as const
}

export function usePostCommunicationPreferences202609StatusesBatchUnsubscribeAllRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
      >[0]
      options: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCommunicationPreferences202609StatusesBatchUnsubscribeAllReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
        >[0]
        options: Parameters<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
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
              (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
            >[0]
            options: Parameters<
              (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['communication-preferences']['2026-09'].statuses.batch[
          'unsubscribe-all'
        ].read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommunicationPreferences202609StatusesBatchWriteKey() {
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/batch/write',
    'POST',
  ] as const
}

export function usePostCommunicationPreferences202609StatusesBatchWrite<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
      >[0]
      options?: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommunicationPreferences202609StatusesBatchWriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
        >[0]
        options?: Parameters<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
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
              (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
            >[0]
            options?: Parameters<
              (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['communication-preferences'][
          '2026-09'
        ].statuses.batch.write.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommunicationPreferences202609StatusesSubscriberIdStringKey(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: Parameters<
    ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/{subscriberIdString}',
    params,
    keyArgs,
  ] as const
}

export function useGetCommunicationPreferences202609StatusesSubscriberIdString<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommunicationPreferences202609StatusesSubscriberIdStringKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['communication-preferences']['2026-09']
          .statuses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommunicationPreferences202609StatusesSubscriberIdString<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommunicationPreferences202609StatusesSubscriberIdStringKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['communication-preferences']['2026-09']
          .statuses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommunicationPreferences202609StatusesSubscriberIdStringKey() {
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/{subscriberIdString}',
    'POST',
  ] as const
}

export function usePostCommunicationPreferences202609StatusesSubscriberIdString<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommunicationPreferences202609StatusesSubscriberIdStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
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
                (typeof client)['communication-preferences']['2026-09']['statuses']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['communication-preferences']['2026-09']['statuses']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['communication-preferences']['2026-09']
          .statuses(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllKey(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: Parameters<
    ReturnType<
      (typeof client)['communication-preferences']['2026-09']['statuses']
    >['unsubscribe-all']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/{subscriberIdString}/unsubscribe-all',
    params,
    keyArgs,
  ] as const
}

export function useGetCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']
        >['unsubscribe-all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['communication-preferences']['2026-09']['statuses']
            >['unsubscribe-all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']
      >['unsubscribe-all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllKey(
            params,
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
              (typeof client)['communication-preferences']['2026-09']['statuses']
            >['unsubscribe-all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['communication-preferences']['2026-09']
          .statuses(params)
          ['unsubscribe-all'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']
        >['unsubscribe-all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['communication-preferences']['2026-09']['statuses']
            >['unsubscribe-all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']
      >['unsubscribe-all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllKey(
            params,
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
              (typeof client)['communication-preferences']['2026-09']['statuses']
            >['unsubscribe-all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['communication-preferences']['2026-09']
          .statuses(params)
          ['unsubscribe-all'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllKey() {
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/{subscriberIdString}/unsubscribe-all',
    'POST',
  ] as const
}

export function usePostCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']
        >['unsubscribe-all']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['communication-preferences']['2026-09']['statuses']
            >['unsubscribe-all']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['communication-preferences']['2026-09']['statuses']
          >['unsubscribe-all']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['communication-preferences']['2026-09']['statuses']
          >['unsubscribe-all']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['communication-preferences']['2026-09']['statuses']
            >['unsubscribe-all']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['communication-preferences']['2026-09']['statuses']
          >['unsubscribe-all']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['communication-preferences']['2026-09']['statuses']
          >['unsubscribe-all']['post']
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
                (typeof client)['communication-preferences']['2026-09']['statuses']
              >['unsubscribe-all']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client)['communication-preferences']['2026-09']['statuses']
              >['unsubscribe-all']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['communication-preferences']['2026-09']
          .statuses(params)
          ['unsubscribe-all'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
