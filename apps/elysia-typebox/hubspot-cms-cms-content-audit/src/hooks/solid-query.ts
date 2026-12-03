import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getCmsAuditLogs202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms)['audit-logs']['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsAuditLogs202609QueryKey>
  >({
    queryKey: getCmsAuditLogs202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['audit-logs']['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCmsAuditLogs202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCmsAuditLogs202609QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms)['audit-logs']['2026-09']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCmsAuditLogs202609QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCmsAuditLogs202609Export<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCmsAuditLogs202609ExportMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
