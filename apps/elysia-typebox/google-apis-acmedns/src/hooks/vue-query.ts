import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AcmeChallengeSetsRootDomainQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.acmeChallengeSets>[0]>,
) {
  return ['v1', '/v1/acmeChallengeSets/{rootDomain}', toValue(params)] as const
}

export function getV1AcmeChallengeSetsRootDomainQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.acmeChallengeSets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.acmeChallengeSets>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AcmeChallengeSetsRootDomainQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .acmeChallengeSets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AcmeChallengeSetsRootDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.acmeChallengeSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.acmeChallengeSets>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.acmeChallengeSets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.acmeChallengeSets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.acmeChallengeSets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AcmeChallengeSetsRootDomainQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.acmeChallengeSets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AcmeChallengeSetsRootDomainQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .acmeChallengeSets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
