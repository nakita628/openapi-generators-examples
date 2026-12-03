import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getGetV2AdminAnalyticsKey(
  options: Parameters<typeof client.v2.admin.analytics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/admin/analytics', keyArgs] as const
}

export function useGetV2AdminAnalytics<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.admin.analytics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.admin.analytics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.admin.analytics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdminAnalyticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.admin.analytics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.admin.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdminAnalytics<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.admin.analytics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.admin.analytics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.admin.analytics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdminAnalyticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.admin.analytics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.admin.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AdminAnalyticsCustomTagsKey(
  options: Parameters<(typeof client.v2.admin.analytics)['custom-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/admin/analytics/custom-tags', keyArgs] as const
}

export function useGetV2AdminAnalyticsCustomTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2.admin.analytics)['custom-tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdminAnalyticsCustomTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.admin.analytics['custom-tags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdminAnalyticsCustomTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2.admin.analytics)['custom-tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdminAnalyticsCustomTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.admin.analytics['custom-tags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AdminDeveloperKeysKey() {
  return ['v2', '/v2/admin/developer-keys'] as const
}

export function useGetV2AdminDeveloperKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.admin)['developer-keys']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdminDeveloperKeysKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.admin['developer-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdminDeveloperKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.admin)['developer-keys']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdminDeveloperKeysKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.admin['developer-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdminDeveloperKeysKey() {
  return ['v2', '/v2/admin/developer-keys', 'POST'] as const
}

export function usePostV2AdminDeveloperKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.admin)['developer-keys']['post']>[0]
      options?: Parameters<(typeof client.v2.admin)['developer-keys']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdminDeveloperKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.admin)['developer-keys']['post']>[0]
        options?: Parameters<(typeof client.v2.admin)['developer-keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.admin)['developer-keys']['post']>[0]
            options?: Parameters<(typeof client.v2.admin)['developer-keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.admin['developer-keys'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2AdminDeveloperKeysDeactivateKey() {
  return ['v2', '/v2/admin/developer-keys/deactivate', 'PUT'] as const
}

export function usePutV2AdminDeveloperKeysDeactivate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>[0]
      options?: Parameters<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2AdminDeveloperKeysDeactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>[0]
        options?: Parameters<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>[0]
            options?: Parameters<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.admin['developer-keys'].deactivate.put(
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

export function getPutV2AdminDeveloperKeysLabelKey() {
  return ['v2', '/v2/admin/developer-keys/label', 'PUT'] as const
}

export function usePutV2AdminDeveloperKeysLabel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['label']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['label']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.admin)['developer-keys']['label']['put']>[0]
      options?: Parameters<(typeof client.v2.admin)['developer-keys']['label']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2AdminDeveloperKeysLabelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['label']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.admin)['developer-keys']['label']['put']>[0]
        options?: Parameters<(typeof client.v2.admin)['developer-keys']['label']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.admin)['developer-keys']['label']['put']>[0]
            options?: Parameters<(typeof client.v2.admin)['developer-keys']['label']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.admin['developer-keys'].label.put(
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

export function getPutV2AdminDeveloperKeysLimitsKey() {
  return ['v2', '/v2/admin/developer-keys/limits', 'PUT'] as const
}

export function usePutV2AdminDeveloperKeysLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['limits']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['limits']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.admin)['developer-keys']['limits']['put']>[0]
      options?: Parameters<(typeof client.v2.admin)['developer-keys']['limits']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2AdminDeveloperKeysLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['limits']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.admin)['developer-keys']['limits']['put']>[0]
        options?: Parameters<(typeof client.v2.admin)['developer-keys']['limits']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.admin)['developer-keys']['limits']['put']>[0]
            options?: Parameters<(typeof client.v2.admin)['developer-keys']['limits']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.admin['developer-keys'].limits.put(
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

export function getPostV2TranslateKey() {
  return ['v2', '/v2/translate', 'POST'] as const
}

export function usePostV2Translate<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.translate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.translate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.translate.post>[0]
      options?: Parameters<typeof client.v2.translate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TranslateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.translate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.translate.post>[0]
        options?: Parameters<typeof client.v2.translate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.translate.post>[0]
            options?: Parameters<typeof client.v2.translate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.translate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2DocumentKey() {
  return ['v2', '/v2/document', 'POST'] as const
}

export function usePostV2Document<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.document.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.document.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.document.post>[0]
      options?: Parameters<typeof client.v2.document.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.document.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.document.post>[0]
        options?: Parameters<typeof client.v2.document.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.document.post>[0]
            options?: Parameters<typeof client.v2.document.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.document.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2DocumentDocumentIdKey() {
  return ['v2', '/v2/document/{document_id}', 'POST'] as const
}

export function usePostV2DocumentDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.document>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.document>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.document>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.document>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.document>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DocumentDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.document>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.document>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.document>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.document>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.document>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.document(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2DocumentDocumentIdResultKey() {
  return ['v2', '/v2/document/{document_id}/result', 'POST'] as const
}

export function usePostV2DocumentDocumentIdResult<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.document>['result']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.document>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.document>['result']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.document>['result']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.document>['result']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DocumentDocumentIdResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.document>['result']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.document>['result']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.document>['result']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.document>['result']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.document>['result']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.document(params).result.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2GlossaryLanguagePairsKey() {
  return ['v2', '/v2/glossary-language-pairs'] as const
}

export function useGetV2GlossaryLanguagePairs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['glossary-language-pairs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GlossaryLanguagePairsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['glossary-language-pairs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2GlossaryLanguagePairs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['glossary-language-pairs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GlossaryLanguagePairsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['glossary-language-pairs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3GlossariesKey() {
  return ['v3', '/v3/glossaries'] as const
}

export function useGetV3Glossaries<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.glossaries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.glossaries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.glossaries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3GlossariesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v3.glossaries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.glossaries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3Glossaries<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.glossaries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.glossaries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.glossaries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3GlossariesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v3.glossaries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.glossaries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3GlossariesKey() {
  return ['v3', '/v3/glossaries', 'POST'] as const
}

export function usePostV3Glossaries<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.glossaries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.glossaries.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v3.glossaries.post>[0]
      options?: Parameters<typeof client.v3.glossaries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3GlossariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v3.glossaries.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v3.glossaries.post>[0]
        options?: Parameters<typeof client.v3.glossaries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v3.glossaries.post>[0]
            options?: Parameters<typeof client.v3.glossaries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.glossaries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3GlossariesGlossaryIdKey(
  params: Parameters<typeof client.v3.glossaries>[0],
) {
  return ['v3', '/v3/glossaries/{glossary_id}', params] as const
}

export function useGetV3GlossariesGlossaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.glossaries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3GlossariesGlossaryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.glossaries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3GlossariesGlossaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.glossaries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3GlossariesGlossaryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.glossaries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV3GlossariesGlossaryIdKey() {
  return ['v3', '/v3/glossaries/{glossary_id}', 'DELETE'] as const
}

export function useDeleteV3GlossariesGlossaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.glossaries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.glossaries>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3GlossariesGlossaryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.glossaries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.glossaries>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v3.glossaries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3.glossaries>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.glossaries(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV3GlossariesGlossaryIdKey() {
  return ['v3', '/v3/glossaries/{glossary_id}', 'PATCH'] as const
}

export function usePatchV3GlossariesGlossaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.glossaries>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v3.glossaries>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV3GlossariesGlossaryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.glossaries>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v3.glossaries>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3.glossaries>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v3.glossaries>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.glossaries(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3GlossariesGlossaryIdEntriesKey(
  params: Parameters<typeof client.v3.glossaries>[0],
  options: Parameters<ReturnType<typeof client.v3.glossaries>['entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/glossaries/{glossary_id}/entries', params, keyArgs] as const
}

export function useGetV3GlossariesGlossaryIdEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v3.glossaries>['entries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3GlossariesGlossaryIdEntriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.glossaries(params).entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3GlossariesGlossaryIdEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v3.glossaries>['entries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3GlossariesGlossaryIdEntriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.glossaries(params).entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV3GlossariesGlossaryIdDictionariesKey() {
  return ['v3', '/v3/glossaries/{glossary_id}/dictionaries', 'PUT'] as const
}

export function usePutV3GlossariesGlossaryIdDictionaries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV3GlossariesGlossaryIdDictionariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .glossaries(params)
          .dictionaries.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV3GlossariesGlossaryIdDictionariesKey() {
  return ['v3', '/v3/glossaries/{glossary_id}/dictionaries', 'DELETE'] as const
}

export function useDeleteV3GlossariesGlossaryIdDictionaries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>[0]
        options: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3GlossariesGlossaryIdDictionariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>[0]
        options: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .glossaries(params)
          .dictionaries.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2GlossariesKey() {
  return ['v2', '/v2/glossaries'] as const
}

export function useGetV2Glossaries<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.glossaries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.glossaries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.glossaries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2GlossariesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.glossaries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.glossaries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Glossaries<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.glossaries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.glossaries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.glossaries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2GlossariesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.glossaries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.glossaries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2GlossariesKey() {
  return ['v2', '/v2/glossaries', 'POST'] as const
}

export function usePostV2Glossaries<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.glossaries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.glossaries.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.glossaries.post>[0]
      options?: Parameters<typeof client.v2.glossaries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2GlossariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.glossaries.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.glossaries.post>[0]
        options?: Parameters<typeof client.v2.glossaries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.glossaries.post>[0]
            options?: Parameters<typeof client.v2.glossaries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.glossaries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2GlossariesGlossaryIdKey(
  params: Parameters<typeof client.v2.glossaries>[0],
) {
  return ['v2', '/v2/glossaries/{glossary_id}', params] as const
}

export function useGetV2GlossariesGlossaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.glossaries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.glossaries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GlossariesGlossaryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.glossaries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2GlossariesGlossaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.glossaries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.glossaries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GlossariesGlossaryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.glossaries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2GlossariesGlossaryIdKey() {
  return ['v2', '/v2/glossaries/{glossary_id}', 'DELETE'] as const
}

export function useDeleteV2GlossariesGlossaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.glossaries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.glossaries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.glossaries>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2GlossariesGlossaryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.glossaries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.glossaries>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.glossaries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.glossaries>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.glossaries(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2GlossariesGlossaryIdEntriesKey(
  params: Parameters<typeof client.v2.glossaries>[0],
) {
  return ['v2', '/v2/glossaries/{glossary_id}/entries', params] as const
}

export function useGetV2GlossariesGlossaryIdEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.glossaries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.glossaries>['entries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GlossariesGlossaryIdEntriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.glossaries(params).entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2GlossariesGlossaryIdEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.glossaries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.glossaries>['entries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GlossariesGlossaryIdEntriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.glossaries(params).entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2WriteRephraseKey() {
  return ['v2', '/v2/write/rephrase', 'POST'] as const
}

export function usePostV2WriteRephrase<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.write.rephrase.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.write.rephrase.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.write.rephrase.post>[0]
      options?: Parameters<typeof client.v2.write.rephrase.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WriteRephraseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.write.rephrase.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.write.rephrase.post>[0]
        options?: Parameters<typeof client.v2.write.rephrase.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.write.rephrase.post>[0]
            options?: Parameters<typeof client.v2.write.rephrase.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.write.rephrase.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2WriteCorrectKey() {
  return ['v2', '/v2/write/correct', 'POST'] as const
}

export function usePostV2WriteCorrect<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.write.correct.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.write.correct.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.write.correct.post>[0]
      options?: Parameters<typeof client.v2.write.correct.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WriteCorrectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.write.correct.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.write.correct.post>[0]
        options?: Parameters<typeof client.v2.write.correct.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.write.correct.post>[0]
            options?: Parameters<typeof client.v2.write.correct.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.write.correct.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UsageKey() {
  return ['v2', '/v2/usage'] as const
}

export function useGetV2Usage<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.usage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.usage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2UsageKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.usage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Usage<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.usage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.usage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2UsageKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.usage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2LanguagesKey(options?: Parameters<typeof client.v2.languages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/languages', keyArgs] as const
}

export function useGetV2Languages<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.languages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.languages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.languages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Languages<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.languages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.languages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.languages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3SpokenTermsKey() {
  return ['v3', '/v3/spoken-terms'] as const
}

export function useGetV3SpokenTerms<
  TError = Exclude<Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v3)['spoken-terms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3SpokenTermsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3['spoken-terms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3SpokenTerms<
  TError = Exclude<Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v3)['spoken-terms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3SpokenTermsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3['spoken-terms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3SpokenTermsKey() {
  return ['v3', '/v3/spoken-terms', 'POST'] as const
}

export function usePostV3SpokenTerms<
  TError = Exclude<Awaited<ReturnType<(typeof client.v3)['spoken-terms']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['spoken-terms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v3)['spoken-terms']['post']>[0]
      options?: Parameters<(typeof client.v3)['spoken-terms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3SpokenTermsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v3)['spoken-terms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v3)['spoken-terms']['post']>[0]
        options?: Parameters<(typeof client.v3)['spoken-terms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v3)['spoken-terms']['post']>[0]
            options?: Parameters<(typeof client.v3)['spoken-terms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3['spoken-terms'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3SpokenTermsSpokenTermsIdKey(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
) {
  return ['v3', '/v3/spoken-terms/{spoken_terms_id}', params] as const
}

export function useGetV3SpokenTermsSpokenTermsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3SpokenTermsSpokenTermsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3['spoken-terms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3SpokenTermsSpokenTermsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3SpokenTermsSpokenTermsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3['spoken-terms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV3SpokenTermsSpokenTermsIdKey() {
  return ['v3', '/v3/spoken-terms/{spoken_terms_id}', 'DELETE'] as const
}

export function useDeleteV3SpokenTermsSpokenTermsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3SpokenTermsSpokenTermsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3['spoken-terms'](params).delete(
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

export function getPatchV3SpokenTermsSpokenTermsIdKey() {
  return ['v3', '/v3/spoken-terms/{spoken_terms_id}', 'PATCH'] as const
}

export function usePatchV3SpokenTermsSpokenTermsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV3SpokenTermsSpokenTermsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3['spoken-terms'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3SpokenTermsSpokenTermsIdEntriesKey(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/spoken-terms/{spoken_terms_id}/entries', params, keyArgs] as const
}

export function useGetV3SpokenTermsSpokenTermsIdEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3SpokenTermsSpokenTermsIdEntriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3['spoken-terms'](params).entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3SpokenTermsSpokenTermsIdEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3SpokenTermsSpokenTermsIdEntriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3['spoken-terms'](params).entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV3SpokenTermsSpokenTermsIdTermListsKey() {
  return ['v3', '/v3/spoken-terms/{spoken_terms_id}/term-lists', 'PUT'] as const
}

export function usePutV3SpokenTermsSpokenTermsIdTermLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV3SpokenTermsSpokenTermsIdTermListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3['spoken-terms'](params)['term-lists'].put(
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

export function getDeleteV3SpokenTermsSpokenTermsIdTermListsKey() {
  return ['v3', '/v3/spoken-terms/{spoken_terms_id}/term-lists', 'DELETE'] as const
}

export function useDeleteV3SpokenTermsSpokenTermsIdTermLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3SpokenTermsSpokenTermsIdTermListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']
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
              ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3['spoken-terms'](params)['term-lists'].delete(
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

export function getGetV3LanguagesResourcesKey() {
  return ['v3', '/v3/languages/resources'] as const
}

export function useGetV3LanguagesResources<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.languages.resources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.languages.resources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.languages.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LanguagesResourcesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v3.languages.resources.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.languages.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3LanguagesResources<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.languages.resources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.languages.resources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.languages.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LanguagesResourcesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v3.languages.resources.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.languages.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3LanguagesKey(options: Parameters<typeof client.v3.languages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/languages', keyArgs] as const
}

export function useGetV3Languages<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.languages.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.languages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v3.languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LanguagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v3.languages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3Languages<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.languages.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.languages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v3.languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LanguagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v3.languages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3TranslationMemoriesKey(
  options?: Parameters<typeof client.v3.translation_memories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/translation_memories', keyArgs] as const
}

export function useGetV3TranslationMemories<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.translation_memories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v3.translation_memories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.translation_memories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3TranslationMemoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v3.translation_memories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.translation_memories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3TranslationMemories<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.translation_memories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v3.translation_memories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.translation_memories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3TranslationMemoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v3.translation_memories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.translation_memories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3TranslationMemoriesImportKey() {
  return ['v3', '/v3/translation_memories/import', 'POST'] as const
}

export function usePostV3TranslationMemoriesImport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.translation_memories.import.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v3.translation_memories.import.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v3.translation_memories.import.post>[0]
      options?: Parameters<typeof client.v3.translation_memories.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3TranslationMemoriesImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v3.translation_memories.import.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v3.translation_memories.import.post>[0]
        options?: Parameters<typeof client.v3.translation_memories.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v3.translation_memories.import.post>[0]
            options?: Parameters<typeof client.v3.translation_memories.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.translation_memories.import.post(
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

export function getGetV3TranslationMemoriesJobsJobIdKey(
  params: Parameters<typeof client.v3.translation_memories.jobs>[0],
) {
  return ['v3', '/v3/translation_memories/jobs/{job_id}', params] as const
}

export function useGetV3TranslationMemoriesJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.translation_memories.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3TranslationMemoriesJobsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.translation_memories.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3TranslationMemoriesJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.translation_memories.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3TranslationMemoriesJobsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.translation_memories.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3TranslationMemoriesTranslationMemoryIdKey(
  params: Parameters<typeof client.v3.translation_memories>[0],
) {
  return ['v3', '/v3/translation_memories/{translation_memory_id}', params] as const
}

export function useGetV3TranslationMemoriesTranslationMemoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.translation_memories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3TranslationMemoriesTranslationMemoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.translation_memories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3TranslationMemoriesTranslationMemoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.translation_memories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3TranslationMemoriesTranslationMemoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.translation_memories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV3TranslationMemoriesTranslationMemoryIdKey() {
  return ['v3', '/v3/translation_memories/{translation_memory_id}', 'DELETE'] as const
}

export function useDeleteV3TranslationMemoriesTranslationMemoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.translation_memories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.translation_memories>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3TranslationMemoriesTranslationMemoryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.translation_memories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.translation_memories>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v3.translation_memories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3.translation_memories>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .translation_memories(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3TranslationMemoriesTranslationMemoryIdSegmentsKey(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: Parameters<ReturnType<typeof client.v3.translation_memories>['segments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/translation_memories/{translation_memory_id}/segments',
    params,
    keyArgs,
  ] as const
}

export function useGetV3TranslationMemoriesTranslationMemoryIdSegments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.translation_memories>['segments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3TranslationMemoriesTranslationMemoryIdSegmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3
          .translation_memories(params)
          .segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3TranslationMemoriesTranslationMemoryIdSegments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.translation_memories>['segments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3TranslationMemoriesTranslationMemoryIdSegmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3
          .translation_memories(params)
          .segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3TranslationMemoriesTranslationMemoryIdExportKey() {
  return ['v3', '/v3/translation_memories/{translation_memory_id}/export', 'POST'] as const
}

export function usePostV3TranslationMemoriesTranslationMemoryIdExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.translation_memories>['export']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.translation_memories>['export']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.translation_memories>['export']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3TranslationMemoriesTranslationMemoryIdExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.translation_memories>['export']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.translation_memories>['export']['post']>[1]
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
              ReturnType<typeof client.v3.translation_memories>['export']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v3.translation_memories>['export']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .translation_memories(params)
          .export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3StyleProfilesKey(
  options?: Parameters<typeof client.v3.style_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/style_profiles', keyArgs] as const
}

export function useGetV3StyleProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.style_profiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.style_profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3StyleProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v3.style_profiles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.style_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3StyleProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.style_profiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.style_profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3StyleProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v3.style_profiles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.style_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3StyleProfilesKey() {
  return ['v3', '/v3/style_profiles', 'POST'] as const
}

export function usePostV3StyleProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_profiles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.style_profiles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v3.style_profiles.post>[0]
      options?: Parameters<typeof client.v3.style_profiles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3StyleProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v3.style_profiles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v3.style_profiles.post>[0]
        options?: Parameters<typeof client.v3.style_profiles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v3.style_profiles.post>[0]
            options?: Parameters<typeof client.v3.style_profiles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.style_profiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3StyleProfilesStyleProfileIdKey(
  params: Parameters<typeof client.v3.style_profiles>[0],
) {
  return ['v3', '/v3/style_profiles/{style_profile_id}', params] as const
}

export function useGetV3StyleProfilesStyleProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.style_profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3StyleProfilesStyleProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.style_profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3StyleProfilesStyleProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.style_profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3StyleProfilesStyleProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.style_profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV3StyleProfilesStyleProfileIdKey() {
  return ['v3', '/v3/style_profiles/{style_profile_id}', 'DELETE'] as const
}

export function useDeleteV3StyleProfilesStyleProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.style_profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.style_profiles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3StyleProfilesStyleProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.style_profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.style_profiles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v3.style_profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3.style_profiles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.style_profiles(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV3StyleProfilesStyleProfileIdKey() {
  return ['v3', '/v3/style_profiles/{style_profile_id}', 'PATCH'] as const
}

export function usePatchV3StyleProfilesStyleProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.style_profiles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v3.style_profiles>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV3StyleProfilesStyleProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.style_profiles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v3.style_profiles>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3.style_profiles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v3.style_profiles>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.style_profiles(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3StyleRulesKey(options?: Parameters<typeof client.v3.style_rules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/style_rules', keyArgs] as const
}

export function useGetV3StyleRules<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_rules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.style_rules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.style_rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3StyleRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v3.style_rules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.style_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3StyleRules<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_rules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.style_rules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.style_rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3StyleRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v3.style_rules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.style_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3StyleRulesKey() {
  return ['v3', '/v3/style_rules', 'POST'] as const
}

export function usePostV3StyleRules<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_rules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.style_rules.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v3.style_rules.post>[0]
      options?: Parameters<typeof client.v3.style_rules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3StyleRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v3.style_rules.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v3.style_rules.post>[0]
        options?: Parameters<typeof client.v3.style_rules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v3.style_rules.post>[0]
            options?: Parameters<typeof client.v3.style_rules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.style_rules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3StyleRulesStyleIdKey(params: Parameters<typeof client.v3.style_rules>[0]) {
  return ['v3', '/v3/style_rules/{style_id}', params] as const
}

export function useGetV3StyleRulesStyleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.style_rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3StyleRulesStyleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.style_rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3StyleRulesStyleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.style_rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3StyleRulesStyleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.style_rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV3StyleRulesStyleIdKey() {
  return ['v3', '/v3/style_rules/{style_id}', 'DELETE'] as const
}

export function useDeleteV3StyleRulesStyleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.style_rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.style_rules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3StyleRulesStyleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.style_rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.style_rules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v3.style_rules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3.style_rules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.style_rules(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV3StyleRulesStyleIdKey() {
  return ['v3', '/v3/style_rules/{style_id}', 'PATCH'] as const
}

export function usePatchV3StyleRulesStyleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.style_rules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v3.style_rules>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV3StyleRulesStyleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.style_rules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v3.style_rules>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3.style_rules>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v3.style_rules>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.style_rules(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV3StyleRulesStyleIdConfiguredRulesKey() {
  return ['v3', '/v3/style_rules/{style_id}/configured_rules', 'PUT'] as const
}

export function usePutV3StyleRulesStyleIdConfiguredRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV3StyleRulesStyleIdConfiguredRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v3.style_rules>['configured_rules']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .style_rules(params)
          .configured_rules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3StyleRulesStyleIdCustomInstructionsKey() {
  return ['v3', '/v3/style_rules/{style_id}/custom_instructions', 'POST'] as const
}

export function usePostV3StyleRulesStyleIdCustomInstructions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3StyleRulesStyleIdCustomInstructionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']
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
              ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .style_rules(params)
          .custom_instructions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3StyleRulesStyleIdCustomInstructionsInstructionIdKey(
  params: Parameters<typeof client.v3.style_rules>[0],
  params2: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']>[0],
) {
  return [
    'v3',
    '/v3/style_rules/{style_id}/custom_instructions/{instruction_id}',
    params,
    params2,
  ] as const
}

export function useGetV3StyleRulesStyleIdCustomInstructionsInstructionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  params2: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3StyleRulesStyleIdCustomInstructionsInstructionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3
          .style_rules(params)
          .custom_instructions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3StyleRulesStyleIdCustomInstructionsInstructionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  params2: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3StyleRulesStyleIdCustomInstructionsInstructionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3
          .style_rules(params)
          .custom_instructions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV3StyleRulesStyleIdCustomInstructionsInstructionIdKey() {
  return ['v3', '/v3/style_rules/{style_id}/custom_instructions/{instruction_id}', 'PUT'] as const
}

export function usePutV3StyleRulesStyleIdCustomInstructionsInstructionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  params2: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV3StyleRulesStyleIdCustomInstructionsInstructionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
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
              ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .style_rules(params)
          .custom_instructions(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV3StyleRulesStyleIdCustomInstructionsInstructionIdKey() {
  return [
    'v3',
    '/v3/style_rules/{style_id}/custom_instructions/{instruction_id}',
    'DELETE',
  ] as const
}

export function useDeleteV3StyleRulesStyleIdCustomInstructionsInstructionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  params2: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3StyleRulesStyleIdCustomInstructionsInstructionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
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
              ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .style_rules(params)
          .custom_instructions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3VoiceRealtimeKey(
  options: Parameters<typeof client.v3.voice.realtime.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/voice/realtime', keyArgs] as const
}

export function useGetV3VoiceRealtime<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.voice.realtime.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.voice.realtime.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v3.voice.realtime.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3VoiceRealtimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v3.voice.realtime.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.voice.realtime.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3VoiceRealtime<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.voice.realtime.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.voice.realtime.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v3.voice.realtime.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3VoiceRealtimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v3.voice.realtime.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.voice.realtime.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3VoiceRealtimeKey() {
  return ['v3', '/v3/voice/realtime', 'POST'] as const
}

export function usePostV3VoiceRealtime<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.voice.realtime.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.voice.realtime.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v3.voice.realtime.post>[0]
      options?: Parameters<typeof client.v3.voice.realtime.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3VoiceRealtimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v3.voice.realtime.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v3.voice.realtime.post>[0]
        options?: Parameters<typeof client.v3.voice.realtime.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v3.voice.realtime.post>[0]
            options?: Parameters<typeof client.v3.voice.realtime.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.voice.realtime.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsVoiceTranslateKey() {
  return ['v1', '/v1/jobs/voice/translate', 'POST'] as const
}

export function usePostV1JobsVoiceTranslate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.voice.translate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.voice.translate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.voice.translate.post>[0]
      options?: Parameters<typeof client.v1.jobs.voice.translate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsVoiceTranslateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.voice.translate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.voice.translate.post>[0]
        options?: Parameters<typeof client.v1.jobs.voice.translate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.voice.translate.post>[0]
            options?: Parameters<typeof client.v1.jobs.voice.translate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.voice.translate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1JobsVoiceTranslateJobIdKey(
  params: Parameters<typeof client.v1.jobs.voice.translate>[0],
  options?: Parameters<ReturnType<typeof client.v1.jobs.voice.translate>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/jobs/voice/translate/{job_id}', params, keyArgs] as const
}

export function useGetV1JobsVoiceTranslateJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.jobs.voice.translate>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.jobs.voice.translate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1JobsVoiceTranslateJobIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.jobs.voice.translate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1JobsVoiceTranslateJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.jobs.voice.translate>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.jobs.voice.translate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1JobsVoiceTranslateJobIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.jobs.voice.translate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1QualityEvaluationsJobIdKey(
  params: Parameters<(typeof client.v1)['quality-evaluations']>[0],
) {
  return ['v1', '/v1/quality-evaluations/{job_id}', params] as const
}

export function useGetV1QualityEvaluationsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['quality-evaluations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1QualityEvaluationsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['quality-evaluations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1QualityEvaluationsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['quality-evaluations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1QualityEvaluationsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['quality-evaluations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
