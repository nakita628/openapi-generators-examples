import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getIndexPhpAppsFilesVersionsPreviewQueryKey(
  options?: Parameters<(typeof client)['index.php']['apps']['files_versions']['preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/apps/files_versions/preview', keyArgs] as const
}

export function getIndexPhpAppsFilesVersionsPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['apps']['files_versions']['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['files_versions']['preview']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client)['index.php']['apps']['files_versions']['preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['apps']['files_versions']['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpAppsFilesVersionsPreviewQueryKey>
  >({
    queryKey: getIndexPhpAppsFilesVersionsPreviewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].apps.files_versions.preview.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexPhpAppsFilesVersionsPreview<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['apps']['files_versions']['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['files_versions']['preview']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['index.php']['apps']['files_versions']['preview']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexPhpAppsFilesVersionsPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['index.php']['apps']['files_versions']['preview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexPhpAppsFilesVersionsPreviewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexPhpAppsFilesVersionsPreview<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['apps']['files_versions']['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['files_versions']['preview']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['index.php']['apps']['files_versions']['preview']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexPhpAppsFilesVersionsPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['index.php']['apps']['files_versions']['preview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexPhpAppsFilesVersionsPreviewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
