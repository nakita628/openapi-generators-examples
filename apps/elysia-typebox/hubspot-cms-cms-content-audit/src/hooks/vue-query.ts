import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getCmsKey() {
  return ['cms'] as const
}

export function getCmsAuditLogs202609QueryKey(
  options?: Parameters<(typeof client.cms)['audit-logs']['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/audit-logs/2026-09', keyArgs] as const
}

export function getCmsAuditLogs202609QueryOptions(
  options?: Parameters<(typeof client.cms)['audit-logs']['2026-09']['get']>[0],
) {
  return {
    queryKey: getCmsAuditLogs202609QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms['audit-logs']['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCmsAuditLogs202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsAuditLogs202609QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms)['audit-logs']['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCmsAuditLogs202609QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms['audit-logs']['2026-09'].get({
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

export function getPostCmsAuditLogs202609ExportMutationKey() {
  return ['cms', '/cms/audit-logs/2026-09/export', 'POST'] as const
}

export function getPostCmsAuditLogs202609ExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms)['audit-logs']['2026-09']['export']['post']>[0]
      options?: Parameters<(typeof client.cms)['audit-logs']['2026-09']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsAuditLogs202609ExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['audit-logs']['2026-09'].export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsAuditLogs202609Export<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.cms)['audit-logs']['2026-09']['export']['post']>[0]
            options?: Parameters<(typeof client.cms)['audit-logs']['2026-09']['export']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsAuditLogs202609ExportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
