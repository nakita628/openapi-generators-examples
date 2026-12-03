import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AcmeChallengeSetsRootDomainQueryKey(
  params: Parameters<typeof client.v1.acmeChallengeSets>[0],
) {
  return ['v1', '/v1/acmeChallengeSets/{rootDomain}', params] as const
}

export function getV1AcmeChallengeSetsRootDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.acmeChallengeSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.acmeChallengeSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.acmeChallengeSets>[0],
  options?: Parameters<ReturnType<typeof client.v1.acmeChallengeSets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.acmeChallengeSets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AcmeChallengeSetsRootDomainQueryKey>
  >({
    queryKey: getV1AcmeChallengeSetsRootDomainQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .acmeChallengeSets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1AcmeChallengeSetsRootDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.acmeChallengeSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.acmeChallengeSets>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.acmeChallengeSets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.acmeChallengeSets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1AcmeChallengeSetsRootDomainQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.acmeChallengeSets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1AcmeChallengeSetsRootDomainQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
