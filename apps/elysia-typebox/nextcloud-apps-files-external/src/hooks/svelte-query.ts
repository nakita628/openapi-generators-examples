import { createQuery, queryOptions } from '@tanstack/svelte-query'
import type { CreateQueryOptions, QueryClient } from '@tanstack/svelte-query'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getOcsV2PhpAppsFilesExternalApiV1MountsQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/files_external/api/v1/mounts'] as const
}

export function getOcsV2PhpAppsFilesExternalApiV1MountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_external']['api']['v1']['mounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_external']['api']['v1']['mounts']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_external']['api']['v1']['mounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_external']['api']['v1']['mounts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsFilesExternalApiV1MountsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsFilesExternalApiV1MountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_external.api.v1.mounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpAppsFilesExternalApiV1Mounts<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_external']['api']['v1']['mounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_external']['api']['v1']['mounts']['get']
      >
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['files_external']['api']['v1']['mounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsFilesExternalApiV1MountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_external']['api']['v1']['mounts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpAppsFilesExternalApiV1MountsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}
