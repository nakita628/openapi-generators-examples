import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCalendarsKey() {
  return ['calendars'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getColorsKey() {
  return ['colors'] as const
}

export function getFreeBusyKey() {
  return ['freeBusy'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getPostCalendarsKey() {
  return ['calendars', '/calendars', 'POST'] as const
}

export function usePostCalendars<
  TError = Exclude<Awaited<ReturnType<typeof client.calendars.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.calendars.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.calendars.post>[0]
      options?: Parameters<typeof client.calendars.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalendarsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.calendars.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.calendars.post>[0]
        options?: Parameters<typeof client.calendars.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.calendars.post>[0]
            options?: Parameters<typeof client.calendars.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.calendars.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCalendarsCalendarIdKey(params: Parameters<typeof client.calendars>[0]) {
  return ['calendars', '/calendars/{calendarId}', params] as const
}

export function useGetCalendarsCalendarId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calendars>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.calendars>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsCalendarIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsCalendarId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calendars>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.calendars>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsCalendarIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCalendarsCalendarIdKey() {
  return ['calendars', '/calendars/{calendarId}', 'PUT'] as const
}

export function usePutCalendarsCalendarId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calendars>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['put']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCalendarsCalendarIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['put']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calendars>['put']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.calendars(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCalendarsCalendarIdKey() {
  return ['calendars', '/calendars/{calendarId}', 'DELETE'] as const
}

export function useDeleteCalendarsCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.calendars>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCalendarsCalendarIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.calendars>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.calendars>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.calendars(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCalendarsCalendarIdKey() {
  return ['calendars', '/calendars/{calendarId}', 'PATCH'] as const
}

export function usePatchCalendarsCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCalendarsCalendarIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calendars>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.calendars(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCalendarsCalendarIdAclKey(
  params: Parameters<typeof client.calendars>[0],
  options?: Parameters<ReturnType<typeof client.calendars>['acl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calendars', '/calendars/{calendarId}/acl', params, keyArgs] as const
}

export function useGetCalendarsCalendarIdAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.calendars>['acl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsCalendarIdAclKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars(params).acl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsCalendarIdAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.calendars>['acl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsCalendarIdAclKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars(params).acl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCalendarsCalendarIdAclKey() {
  return ['calendars', '/calendars/{calendarId}/acl', 'POST'] as const
}

export function usePostCalendarsCalendarIdAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['acl']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['acl']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalendarsCalendarIdAclKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['acl']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['acl']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calendars>['acl']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['acl']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.calendars(params).acl.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalendarsCalendarIdAclWatchKey() {
  return ['calendars', '/calendars/{calendarId}/acl/watch', 'POST'] as const
}

export function usePostCalendarsCalendarIdAclWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['watch']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['watch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['acl']['watch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['acl']['watch']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalendarsCalendarIdAclWatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['acl']['watch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['acl']['watch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['acl']['watch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calendars>['acl']['watch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['acl']['watch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.calendars(params).acl.watch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCalendarsCalendarIdAclRuleIdKey(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['acl']>[0],
) {
  return ['calendars', '/calendars/{calendarId}/acl/{ruleId}', params, params2] as const
}

export function useGetCalendarsCalendarIdAclRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['acl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsCalendarIdAclRuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars(params).acl(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsCalendarIdAclRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['acl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsCalendarIdAclRuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars(params).acl(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCalendarsCalendarIdAclRuleIdKey() {
  return ['calendars', '/calendars/{calendarId}/acl/{ruleId}', 'PUT'] as const
}

export function usePutCalendarsCalendarIdAclRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['acl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCalendarsCalendarIdAclRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calendars(params)
          .acl(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCalendarsCalendarIdAclRuleIdKey() {
  return ['calendars', '/calendars/{calendarId}/acl/{ruleId}', 'DELETE'] as const
}

export function useDeleteCalendarsCalendarIdAclRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['acl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCalendarsCalendarIdAclRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.calendars>['acl']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calendars(params)
          .acl(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCalendarsCalendarIdAclRuleIdKey() {
  return ['calendars', '/calendars/{calendarId}/acl/{ruleId}', 'PATCH'] as const
}

export function usePatchCalendarsCalendarIdAclRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['acl']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCalendarsCalendarIdAclRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['acl']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calendars(params)
          .acl(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalendarsCalendarIdClearKey() {
  return ['calendars', '/calendars/{calendarId}/clear', 'POST'] as const
}

export function usePostCalendarsCalendarIdClear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['clear']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['clear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.calendars>['clear']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['clear']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalendarsCalendarIdClearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['clear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.calendars>['clear']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['clear']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.calendars>['clear']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['clear']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.calendars(params).clear.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCalendarsCalendarIdEventsKey(
  params: Parameters<typeof client.calendars>[0],
  options?: Parameters<ReturnType<typeof client.calendars>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calendars', '/calendars/{calendarId}/events', params, keyArgs] as const
}

export function useGetCalendarsCalendarIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.calendars>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsCalendarIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsCalendarIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.calendars>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsCalendarIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCalendarsCalendarIdEventsKey() {
  return ['calendars', '/calendars/{calendarId}/events', 'POST'] as const
}

export function usePostCalendarsCalendarIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['events']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['events']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalendarsCalendarIdEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['events']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['events']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calendars>['events']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['events']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.calendars(params).events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalendarsCalendarIdEventsImportKey() {
  return ['calendars', '/calendars/{calendarId}/events/import', 'POST'] as const
}

export function usePostCalendarsCalendarIdEventsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['import']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['events']['import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['events']['import']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalendarsCalendarIdEventsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['events']['import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['events']['import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calendars>['events']['import']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['events']['import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calendars(params)
          .events.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalendarsCalendarIdEventsQuickAddKey() {
  return ['calendars', '/calendars/{calendarId}/events/quickAdd', 'POST'] as const
}

export function usePostCalendarsCalendarIdEventsQuickAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>[0]
        options: Parameters<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalendarsCalendarIdEventsQuickAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>[0]
        options: Parameters<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.calendars>['events']['quickAdd']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.calendars>['events']['quickAdd']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calendars(params)
          .events.quickAdd.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalendarsCalendarIdEventsWatchKey() {
  return ['calendars', '/calendars/{calendarId}/events/watch', 'POST'] as const
}

export function usePostCalendarsCalendarIdEventsWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['watch']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['watch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['events']['watch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['events']['watch']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalendarsCalendarIdEventsWatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calendars>['events']['watch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calendars>['events']['watch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calendars>['events']['watch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calendars>['events']['watch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calendars>['events']['watch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calendars(params)
          .events.watch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCalendarsCalendarIdEventsEventIdKey(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['events']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'calendars',
    '/calendars/{calendarId}/events/{eventId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCalendarsCalendarIdEventsEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsCalendarIdEventsEventIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars(params).events(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsCalendarIdEventsEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsCalendarIdEventsEventIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars(params).events(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCalendarsCalendarIdEventsEventIdKey() {
  return ['calendars', '/calendars/{calendarId}/events/{eventId}', 'PUT'] as const
}

export function usePutCalendarsCalendarIdEventsEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCalendarsCalendarIdEventsEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.calendars>['events']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calendars(params)
          .events(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCalendarsCalendarIdEventsEventIdKey() {
  return ['calendars', '/calendars/{calendarId}/events/{eventId}', 'DELETE'] as const
}

export function useDeleteCalendarsCalendarIdEventsEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCalendarsCalendarIdEventsEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.calendars>['events']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.calendars>['events']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calendars(params)
          .events(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCalendarsCalendarIdEventsEventIdKey() {
  return ['calendars', '/calendars/{calendarId}/events/{eventId}', 'PATCH'] as const
}

export function usePatchCalendarsCalendarIdEventsEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCalendarsCalendarIdEventsEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.calendars>['events']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.calendars>['events']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calendars(params)
          .events(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCalendarsCalendarIdEventsEventIdInstancesKey(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['events']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'calendars',
    '/calendars/{calendarId}/events/{eventId}/instances',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCalendarsCalendarIdEventsEventIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsCalendarIdEventsEventIdInstancesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .calendars(params)
          .events(params2)
          .instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsCalendarIdEventsEventIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsCalendarIdEventsEventIdInstancesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['instances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .calendars(params)
          .events(params2)
          .instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCalendarsCalendarIdEventsEventIdMoveKey() {
  return ['calendars', '/calendars/{calendarId}/events/{eventId}/move', 'POST'] as const
}

export function usePostCalendarsCalendarIdEventsEventIdMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars>[0],
  params2: Parameters<ReturnType<typeof client.calendars>['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalendarsCalendarIdEventsEventIdMoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']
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
              ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.calendars>['events']>['move']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calendars(params)
          .events(params2)
          .move.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelsStopKey() {
  return ['channels', '/channels/stop', 'POST'] as const
}

export function usePostChannelsStop<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.stop.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channels.stop.post>[0]
      options?: Parameters<typeof client.channels.stop.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelsStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channels.stop.post>[0]
        options?: Parameters<typeof client.channels.stop.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channels.stop.post>[0]
            options?: Parameters<typeof client.channels.stop.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels.stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetColorsKey() {
  return ['colors', '/colors'] as const
}

export function useGetColors<
  TError = Exclude<Awaited<ReturnType<typeof client.colors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.colors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.colors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetColorsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.colors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.colors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetColors<
  TError = Exclude<Awaited<ReturnType<typeof client.colors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.colors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.colors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetColorsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.colors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.colors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFreeBusyKey() {
  return ['freeBusy', '/freeBusy', 'POST'] as const
}

export function usePostFreeBusy<
  TError = Exclude<Awaited<ReturnType<typeof client.freeBusy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.freeBusy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.freeBusy.post>[0]
      options?: Parameters<typeof client.freeBusy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFreeBusyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.freeBusy.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.freeBusy.post>[0]
        options?: Parameters<typeof client.freeBusy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.freeBusy.post>[0]
            options?: Parameters<typeof client.freeBusy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.freeBusy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersMeCalendarListKey(
  options?: Parameters<typeof client.users.me.calendarList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/calendarList', keyArgs] as const
}

export function useGetUsersMeCalendarList<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.calendarList.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.calendarList.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.calendarList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeCalendarListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.users.me.calendarList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.calendarList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMeCalendarList<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.calendarList.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.calendarList.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.calendarList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeCalendarListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.users.me.calendarList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.calendarList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersMeCalendarListKey() {
  return ['users', '/users/me/calendarList', 'POST'] as const
}

export function usePostUsersMeCalendarList<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.calendarList.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.calendarList.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.calendarList.post>[0]
      options?: Parameters<typeof client.users.me.calendarList.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMeCalendarListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.calendarList.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.calendarList.post>[0]
        options?: Parameters<typeof client.users.me.calendarList.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.calendarList.post>[0]
            options?: Parameters<typeof client.users.me.calendarList.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.calendarList.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersMeCalendarListWatchKey() {
  return ['users', '/users/me/calendarList/watch', 'POST'] as const
}

export function usePostUsersMeCalendarListWatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.calendarList.watch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.calendarList.watch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.calendarList.watch.post>[0]
      options?: Parameters<typeof client.users.me.calendarList.watch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMeCalendarListWatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.calendarList.watch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.calendarList.watch.post>[0]
        options?: Parameters<typeof client.users.me.calendarList.watch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.calendarList.watch.post>[0]
            options?: Parameters<typeof client.users.me.calendarList.watch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.calendarList.watch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersMeCalendarListCalendarIdKey(
  params: Parameters<typeof client.users.me.calendarList>[0],
) {
  return ['users', '/users/me/calendarList/{calendarId}', params] as const
}

export function useGetUsersMeCalendarListCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me.calendarList>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users.me.calendarList>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeCalendarListCalendarIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.calendarList(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMeCalendarListCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me.calendarList>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users.me.calendarList>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeCalendarListCalendarIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.calendarList(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersMeCalendarListCalendarIdKey() {
  return ['users', '/users/me/calendarList/{calendarId}', 'PUT'] as const
}

export function usePutUsersMeCalendarListCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me.calendarList>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users.me.calendarList>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users.me.calendarList>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersMeCalendarListCalendarIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users.me.calendarList>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users.me.calendarList>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users.me.calendarList>['put']>[0]
            options?: Parameters<ReturnType<typeof client.users.me.calendarList>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me
          .calendarList(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersMeCalendarListCalendarIdKey() {
  return ['users', '/users/me/calendarList/{calendarId}', 'DELETE'] as const
}

export function useDeleteUsersMeCalendarListCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me.calendarList>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.me.calendarList>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users.me.calendarList>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersMeCalendarListCalendarIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.me.calendarList>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users.me.calendarList>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users.me.calendarList>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users.me.calendarList>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me
          .calendarList(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersMeCalendarListCalendarIdKey() {
  return ['users', '/users/me/calendarList/{calendarId}', 'PATCH'] as const
}

export function usePatchUsersMeCalendarListCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me.calendarList>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users.me.calendarList>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users.me.calendarList>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersMeCalendarListCalendarIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.calendarList>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users.me.calendarList>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users.me.calendarList>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users.me.calendarList>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users.me.calendarList>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me
          .calendarList(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersMeSettingsKey(
  options?: Parameters<typeof client.users.me.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/settings', keyArgs] as const
}

export function useGetUsersMeSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.me.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMeSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.me.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersMeSettingsWatchKey() {
  return ['users', '/users/me/settings/watch', 'POST'] as const
}

export function usePostUsersMeSettingsWatch<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.settings.watch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.settings.watch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.settings.watch.post>[0]
      options?: Parameters<typeof client.users.me.settings.watch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMeSettingsWatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.settings.watch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.settings.watch.post>[0]
        options?: Parameters<typeof client.users.me.settings.watch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.settings.watch.post>[0]
            options?: Parameters<typeof client.users.me.settings.watch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.settings.watch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersMeSettingsSettingKey(
  params: Parameters<typeof client.users.me.settings>[0],
) {
  return ['users', '/users/me/settings/{setting}', params] as const
}

export function useGetUsersMeSettingsSetting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me.settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users.me.settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeSettingsSettingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMeSettingsSetting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me.settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users.me.settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeSettingsSettingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
