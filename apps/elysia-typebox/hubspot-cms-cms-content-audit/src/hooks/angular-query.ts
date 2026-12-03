import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectCmsAuditLogs202609<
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
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsAuditLogs202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms)['audit-logs']['2026-09']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCmsAuditLogs202609QueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostCmsAuditLogs202609Export<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['audit-logs']['2026-09']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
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
  })
}
