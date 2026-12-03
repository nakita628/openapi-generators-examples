import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMarketingKey() {
  return ['marketing'] as const
}

export function getGetMarketingEmails202609Key(
  options?: Parameters<(typeof client.marketing.emails)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/emails/2026-09', keyArgs] as const
}

export function useGetMarketingEmails202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing.emails)['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.emails['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingEmails202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing.emails)['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.emails['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingEmails202609Key() {
  return ['marketing', '/marketing/emails/2026-09', 'POST'] as const
}

export function usePostMarketingEmails202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.marketing.emails)['2026-09']['post']>[0]
      options?: Parameters<(typeof client.marketing.emails)['2026-09']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingEmails202609Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.marketing.emails)['2026-09']['post']>[0]
        options?: Parameters<(typeof client.marketing.emails)['2026-09']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.marketing.emails)['2026-09']['post']>[0]
            options?: Parameters<(typeof client.marketing.emails)['2026-09']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.emails['2026-09'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingEmails202609AbTestCreateVariationKey() {
  return ['marketing', '/marketing/emails/2026-09/ab-test/create-variation', 'POST'] as const
}

export function usePostMarketingEmails202609AbTestCreateVariation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingEmails202609AbTestCreateVariationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
        >[0]
        options?: Parameters<
          (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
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
              (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.emails['2026-09']['ab-test'][
          'create-variation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingEmails202609CloneKey() {
  return ['marketing', '/marketing/emails/2026-09/clone', 'POST'] as const
}

export function usePostMarketingEmails202609Clone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['clone']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.marketing.emails)['2026-09']['clone']['post']>[0]
      options?: Parameters<(typeof client.marketing.emails)['2026-09']['clone']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingEmails202609CloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.marketing.emails)['2026-09']['clone']['post']>[0]
        options?: Parameters<(typeof client.marketing.emails)['2026-09']['clone']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.marketing.emails)['2026-09']['clone']['post']>[0]
            options?: Parameters<(typeof client.marketing.emails)['2026-09']['clone']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.emails['2026-09'].clone.post(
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

export function getGetMarketingEmails202609StatisticsHistogramKey(
  options?: Parameters<
    (typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/emails/2026-09/statistics/histogram', keyArgs] as const
}

export function useGetMarketingEmails202609StatisticsHistogram<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609StatisticsHistogramKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.emails['2026-09'].statistics.histogram.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingEmails202609StatisticsHistogram<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609StatisticsHistogramKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.emails['2026-09'].statistics.histogram.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingEmails202609StatisticsListKey(
  options?: Parameters<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/emails/2026-09/statistics/list', keyArgs] as const
}

export function useGetMarketingEmails202609StatisticsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609StatisticsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.emails['2026-09'].statistics.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingEmails202609StatisticsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609StatisticsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.emails['2026-09'].statistics.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingEmails202609EmailIdKey(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/emails/2026-09/{emailId}', params, keyArgs] as const
}

export function useGetMarketingEmails202609EmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609EmailIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.emails['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingEmails202609EmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609EmailIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.emails['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMarketingEmails202609EmailIdKey() {
  return ['marketing', '/marketing/emails/2026-09/{emailId}', 'DELETE'] as const
}

export function useDeleteMarketingEmails202609EmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingEmails202609EmailIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.emails['2026-09'](params).delete(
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

export function getPatchMarketingEmails202609EmailIdKey() {
  return ['marketing', '/marketing/emails/2026-09/{emailId}', 'PATCH'] as const
}

export function usePatchMarketingEmails202609EmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMarketingEmails202609EmailIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.emails['2026-09'](params).patch(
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

export function getGetMarketingEmails202609EmailIdAbTestGetVariationKey(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/emails/2026-09/{emailId}/ab-test/get-variation',
    params,
    keyArgs,
  ] as const
}

export function useGetMarketingEmails202609EmailIdAbTestGetVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing.emails)['2026-09']
            >['ab-test']['get-variation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609EmailIdAbTestGetVariationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing.emails)['2026-09']
            >['ab-test']['get-variation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.emails['2026-09'](params)['ab-test']['get-variation'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingEmails202609EmailIdAbTestGetVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing.emails)['2026-09']
            >['ab-test']['get-variation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609EmailIdAbTestGetVariationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing.emails)['2026-09']
            >['ab-test']['get-variation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.emails['2026-09'](params)['ab-test']['get-variation'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingEmails202609EmailIdDraftKey(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
) {
  return ['marketing', '/marketing/emails/2026-09/{emailId}/draft', params] as const
}

export function useGetMarketingEmails202609EmailIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609EmailIdDraftKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.emails['2026-09'](params).draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingEmails202609EmailIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609EmailIdDraftKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.emails['2026-09'](params).draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMarketingEmails202609EmailIdDraftKey() {
  return ['marketing', '/marketing/emails/2026-09/{emailId}/draft', 'PATCH'] as const
}

export function usePatchMarketingEmails202609EmailIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMarketingEmails202609EmailIdDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']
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
              ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.emails['2026-09'](params).draft.patch(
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

export function getPostMarketingEmails202609EmailIdDraftResetKey() {
  return ['marketing', '/marketing/emails/2026-09/{emailId}/draft/reset', 'POST'] as const
}

export function usePostMarketingEmails202609EmailIdDraftReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingEmails202609EmailIdDraftResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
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
              ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.emails['2026-09'](params).draft.reset.post(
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

export function getPostMarketingEmails202609EmailIdPublishKey() {
  return ['marketing', '/marketing/emails/2026-09/{emailId}/publish', 'POST'] as const
}

export function usePostMarketingEmails202609EmailIdPublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingEmails202609EmailIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']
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
              ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.emails['2026-09'](params).publish.post(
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

export function getGetMarketingEmails202609EmailIdRevisionsKey(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/emails/2026-09/{emailId}/revisions', params, keyArgs] as const
}

export function useGetMarketingEmails202609EmailIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609EmailIdRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.emails['2026-09'](params).revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingEmails202609EmailIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609EmailIdRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.emails['2026-09'](params).revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingEmails202609EmailIdRevisionsRevisionIdKey(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0],
) {
  return [
    'marketing',
    '/marketing/emails/2026-09/{emailId}/revisions/{revisionId}',
    params,
    params2,
  ] as const
}

export function useGetMarketingEmails202609EmailIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609EmailIdRevisionsRevisionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.emails['2026-09'](params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingEmails202609EmailIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingEmails202609EmailIdRevisionsRevisionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.emails['2026-09'](params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreKey() {
  return [
    'marketing',
    '/marketing/emails/2026-09/{emailId}/revisions/{revisionId}/restore',
    'POST',
  ] as const
}

export function usePostMarketingEmails202609EmailIdRevisionsRevisionIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
            >['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
          >['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
          >['restore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
            >['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
          >['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
          >['restore']['post']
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
                ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
              >['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
              >['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.emails['2026-09'](params)
          .revisions(params2)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraftKey() {
  return [
    'marketing',
    '/marketing/emails/2026-09/{emailId}/revisions/{revisionId}/restore-to-draft',
    'POST',
  ] as const
}

export function usePostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
        >['restore-to-draft']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
            >['restore-to-draft']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
          >['restore-to-draft']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
          >['restore-to-draft']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
            >['restore-to-draft']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
          >['restore-to-draft']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
          >['restore-to-draft']['post']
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
                ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
              >['restore-to-draft']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
              >['restore-to-draft']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.emails['2026-09'](params)
          .revisions(params2)
          ['restore-to-draft'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingEmails202609EmailIdUnpublishKey() {
  return ['marketing', '/marketing/emails/2026-09/{emailId}/unpublish', 'POST'] as const
}

export function usePostMarketingEmails202609EmailIdUnpublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingEmails202609EmailIdUnpublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']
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
              ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.emails['2026-09'](params).unpublish.post(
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
