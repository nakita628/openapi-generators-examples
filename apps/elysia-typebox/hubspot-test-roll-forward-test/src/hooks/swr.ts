import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getPublicKey() {
  return ['public'] as const
}

export function getGetPublicApiVersioningTest202609WidgetsKey() {
  return ['public', '/public/api/versioning/test/2026-09/widgets'] as const
}

export function useGetPublicApiVersioningTest202609Widgets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiVersioningTest202609WidgetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.public.api.versioning.test['2026-09'].widgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicApiVersioningTest202609Widgets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiVersioningTest202609WidgetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.public.api.versioning.test['2026-09'].widgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicApiVersioningTest202609WidgetsKey() {
  return ['public', '/public/api/versioning/test/2026-09/widgets', 'POST'] as const
}

export function usePostPublicApiVersioningTest202609Widgets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']['post']>[0]
      options?: Parameters<
        (typeof client.public.api.versioning.test)['2026-09']['widgets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicApiVersioningTest202609WidgetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.public.api.versioning.test)['2026-09']['widgets']['post']
        >[0]
        options?: Parameters<
          (typeof client.public.api.versioning.test)['2026-09']['widgets']['post']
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
              (typeof client.public.api.versioning.test)['2026-09']['widgets']['post']
            >[0]
            options?: Parameters<
              (typeof client.public.api.versioning.test)['2026-09']['widgets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.api.versioning.test['2026-09'].widgets.post(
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

export function getGetPublicApiVersioningTest202609WidgetsWidgetIdKey(
  params: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']>[0],
) {
  return ['public', '/public/api/versioning/test/2026-09/widgets/{widgetId}', params] as const
}

export function useGetPublicApiVersioningTest202609WidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiVersioningTest202609WidgetsWidgetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.api.versioning.test['2026-09']
          .widgets(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicApiVersioningTest202609WidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicApiVersioningTest202609WidgetsWidgetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.api.versioning.test['2026-09']
          .widgets(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPublicApiVersioningTest202609WidgetsWidgetIdKey() {
  return ['public', '/public/api/versioning/test/2026-09/widgets/{widgetId}', 'PUT'] as const
}

export function usePutPublicApiVersioningTest202609WidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPublicApiVersioningTest202609WidgetsWidgetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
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
              ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.api.versioning.test['2026-09']
          .widgets(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePublicApiVersioningTest202609WidgetsWidgetIdKey() {
  return ['public', '/public/api/versioning/test/2026-09/widgets/{widgetId}', 'DELETE'] as const
}

export function useDeletePublicApiVersioningTest202609WidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicApiVersioningTest202609WidgetsWidgetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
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
              ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.api.versioning.test['2026-09']
          .widgets(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
