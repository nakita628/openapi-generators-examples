import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAutomationKey() {
  return ['automation'] as const
}

export function getAutomationEmailTemplates202609QueryKey(
  options?: Parameters<(typeof client.automation)['email-templates']['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/email-templates/2026-09', keyArgs] as const
}

export function getAutomationEmailTemplates202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.automation)['email-templates']['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationEmailTemplates202609QueryKey>
  >({
    queryKey: getAutomationEmailTemplates202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation['email-templates']['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAutomationEmailTemplates202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAutomationEmailTemplates202609QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.automation)['email-templates']['2026-09']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAutomationEmailTemplates202609QueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAutomationEmailTemplates202609MutationKey() {
  return ['automation', '/automation/email-templates/2026-09', 'POST'] as const
}

export function getPostAutomationEmailTemplates202609MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.automation)['email-templates']['2026-09']['post']>[0]
      options?: Parameters<(typeof client.automation)['email-templates']['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationEmailTemplates202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation['email-templates']['2026-09'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAutomationEmailTemplates202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.automation)['email-templates']['2026-09']['post']>[0]
            options?: Parameters<
              (typeof client.automation)['email-templates']['2026-09']['post']
            >[1]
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
    const mutationDefaults = getPostAutomationEmailTemplates202609MutationOptions<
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

export function getAutomationEmailTemplates202609FoldersQueryKey(
  options?: Parameters<
    (typeof client.automation)['email-templates']['2026-09']['folders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/email-templates/2026-09/folders', keyArgs] as const
}

export function getAutomationEmailTemplates202609FoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.automation)['email-templates']['2026-09']['folders']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationEmailTemplates202609FoldersQueryKey>
  >({
    queryKey: getAutomationEmailTemplates202609FoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation['email-templates']['2026-09'].folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAutomationEmailTemplates202609Folders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAutomationEmailTemplates202609FoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.automation)['email-templates']['2026-09']['folders']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAutomationEmailTemplates202609FoldersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAutomationEmailTemplates202609TemplateIdQueryKey(
  params: Parameters<(typeof client.automation)['email-templates']['2026-09']>[0],
) {
  return ['automation', '/automation/email-templates/2026-09/{templateId}', params] as const
}

export function getAutomationEmailTemplates202609TemplateIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation)['email-templates']['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationEmailTemplates202609TemplateIdQueryKey>
  >({
    queryKey: getAutomationEmailTemplates202609TemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation['email-templates']
        ['2026-09'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAutomationEmailTemplates202609TemplateId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.automation)['email-templates']['2026-09']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAutomationEmailTemplates202609TemplateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAutomationEmailTemplates202609TemplateIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatchAutomationEmailTemplates202609TemplateIdMutationKey() {
  return ['automation', '/automation/email-templates/2026-09/{templateId}', 'PATCH'] as const
}

export function getPatchAutomationEmailTemplates202609TemplateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.automation)['email-templates']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAutomationEmailTemplates202609TemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation['email-templates']
        ['2026-09'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAutomationEmailTemplates202609TemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.automation)['email-templates']['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
            >[1]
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
    const mutationDefaults = getPatchAutomationEmailTemplates202609TemplateIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
