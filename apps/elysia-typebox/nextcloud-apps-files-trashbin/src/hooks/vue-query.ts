import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getIndexPhpAppsFilesTrashbinPreviewQueryKey(
  options?: Parameters<(typeof client)['index.php']['apps']['files_trashbin']['preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/apps/files_trashbin/preview', keyArgs] as const
}

export function getIndexPhpAppsFilesTrashbinPreviewQueryOptions(
  options?: Parameters<(typeof client)['index.php']['apps']['files_trashbin']['preview']['get']>[0],
) {
  return {
    queryKey: getIndexPhpAppsFilesTrashbinPreviewQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].apps.files_trashbin.preview.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAppsFilesTrashbinPreview<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['apps']['files_trashbin']['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['files_trashbin']['preview']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['index.php']['apps']['files_trashbin']['preview']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['index.php']['apps']['files_trashbin']['preview']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpAppsFilesTrashbinPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['index.php']['apps']['files_trashbin']['preview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexPhpAppsFilesTrashbinPreviewQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].apps.files_trashbin.preview.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
