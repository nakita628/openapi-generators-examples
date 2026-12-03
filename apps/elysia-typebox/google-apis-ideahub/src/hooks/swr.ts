import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1alphaKey() {
  return ['v1alpha'] as const
}

export function getGetV1alphaIdeasKey(options?: Parameters<typeof client.v1alpha.ideas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha', '/v1alpha/ideas', keyArgs] as const
}

export function useGetV1alphaIdeas<
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha.ideas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1alpha.ideas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1alpha.ideas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alphaIdeasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1alpha.ideas.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha.ideas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alphaIdeas<
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha.ideas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1alpha.ideas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1alpha.ideas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alphaIdeasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1alpha.ideas.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha.ideas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1alphaNameKey() {
  return ['v1alpha', '/v1alpha/{name}', 'PATCH'] as const
}

export function usePatchV1alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1alphaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1alphaParentIdeaActivitiesKey() {
  return ['v1alpha', '/v1alpha/{parent}/ideaActivities', 'POST'] as const
}

export function usePostV1alphaParentIdeaActivities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alphaParentIdeaActivitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha>['ideaActivities']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1alpha(params)
          .ideaActivities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1alphaParentIdeasKey(
  params: Parameters<typeof client.v1alpha>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha>['ideas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha', '/v1alpha/{parent}/ideas', params, keyArgs] as const
}

export function useGetV1alphaParentIdeas<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha>['ideas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alphaParentIdeasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha(params).ideas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alphaParentIdeas<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha>['ideas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alphaParentIdeasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha>['ideas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha(params).ideas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1alphaParentLocalesKey(
  params: Parameters<typeof client.v1alpha>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha>['locales']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha', '/v1alpha/{parent}/locales', params, keyArgs] as const
}

export function useGetV1alphaParentLocales<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['locales']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha>['locales']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha>['locales']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alphaParentLocalesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha>['locales']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha(params).locales.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alphaParentLocales<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['locales']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha>['locales']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha>['locales']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alphaParentLocalesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha>['locales']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha(params).locales.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
